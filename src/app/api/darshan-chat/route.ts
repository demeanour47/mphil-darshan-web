import { NextRequest, NextResponse } from "next/server";
import { retrieveCourseContext } from "@/lib/ragSearch";
import {
  generateGroundedChatReply,
  isAccessPinEnabled,
  isGeminiConfigured,
  verifyAccessPin,
  type ChatTurnInput,
} from "@/lib/geminiServer";
import type { CourseId } from "@/types/mphil";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_COURSES = new Set(["all", "ep705", "ep706", "ep707", "ep708", "ep709"]);

const COURSE_LABELS: Record<string, string> = {
  all: "All RJU M.Phil. Semester II Courses (EP 705 – EP 709)",
  ep705: "EP 705 : साङ्ख्य र योग दर्शन (Sankhya & Yoga)",
  ep706: "EP 706 : न्याय र वैशेषिक दर्शन (Nyaya & Vaisheshika)",
  ep707: "EP 707 : पूर्वमीमांसा र वेदान्त (Purva Mimamsa & Vedanta)",
  ep708: "EP 708 : चार्वाक, जैन, बौद्ध, शैव, शाक्त र बोन",
  ep709: "EP 709 : Seminar, Academic Writing & Publication",
};

// Sliding-window in-memory rate limiter per IP (protects free-tier quota per warm container)
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxPerMin = 12;
  const hits = (rateBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (hits.length >= maxPerMin) {
    rateBuckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateBuckets.set(ip, hits);
  if (rateBuckets.size > 500) {
    // Prune stale IPs cleanly
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((ts) => now - ts >= windowMs)) rateBuckets.delete(k);
    }
  }
  return false;
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isSameOriginValid(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) {
    // Some privacy browsers omit Origin on same-origin fetch; verify Sec-Fetch-Site if present
    const sfs = req.headers.get("sec-fetch-site");
    return !sfs || sfs === "same-origin" || sfs === "same-site" || sfs === "none";
  }
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const reqHost = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").toLowerCase();
    if (reqHost && originHost === reqHost) return true;
    const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.toLowerCase();
    if (prodHost && originHost === prodHost) return true;
    if (originHost.startsWith("localhost:") || originHost.startsWith("127.0.0.1:")) return true;
    return false;
  } catch {
    return false;
  }
}

const SECURITY_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};

function buildLocalFallbackReply(
  query: string,
  sources: ReturnType<typeof retrieveCourseContext>["sources"],
  isEp709Context: boolean
): string {
  if (sources.length === 0) {
    return isEp709Context
      ? "I could not find an exact match for that phrase in the course notes. Try keywords like IMRaD, CRAAP, Review Article, Plagiarism, Impact Factor, SJR, Satkaryavada, Syadvada, or Panchikarana."
      : "त्यस शब्दसँग सिधै मिल्ने अनुच्छेद भेटिएन। कृपया सत्कार्यवाद, पञ्चीकरण, पीलुपाक, अपूर्व, स्याद्वाद, प्रतीत्यसमुत्पाद, शैव ३६ तत्त्व वा IMRaD/CRAAP जस्ता मुख्य शब्द राखेर सोध्नुहोस्।";
  }
  const topLines = sources
    .slice(0, 4)
    .map((s, idx) => `**${idx + 1}. [${s.badge}] ${s.title}**\n${s.excerpt}`)
    .join("\n\n");

  const header = isEp709Context
    ? `Here are the closest verified passages from the official syllabus & notes for **"${query}"**:`
    : `तपाईंको प्रश्न **"${query}"** सँग प्रत्यक्ष मिल्ने पाठ्यक्रम र अध्ययन सामग्रीका प्रमुख सन्दर्भहरू :`;

  return `${header}\n\n${topLines}`;
}

export async function POST(req: NextRequest) {
  if (!isSameOriginValid(req)) {
    return NextResponse.json(
      { error: "Forbidden origin." },
      { status: 403, headers: SECURITY_HEADERS }
    );
  }

  if (isAccessPinEnabled()) {
    const providedPin = req.headers.get("x-chat-pin");
    if (!verifyAccessPin(providedPin)) {
      return NextResponse.json(
        { error: "Access PIN required.", pinRequired: true },
        { status: 401, headers: SECURITY_HEADERS }
      );
    }
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          "धेरै अनुरोध पठाइएकोले कृपया एक मिनेट पर्खेर पुनः प्रयास गर्नुहोस् (Rate limit reached).",
      },
      { status: 429, headers: SECURITY_HEADERS }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: SECURITY_HEADERS }
    );
  }

  const payload = body as Record<string, unknown>;
  const rawMessage = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!rawMessage || rawMessage.length > 1200) {
    return NextResponse.json(
      { error: "प्रश्न १ देखि १२०० अक्षरभित्र लेख्नुहोस्।" },
      { status: 400, headers: SECURITY_HEADERS }
    );
  }

  const rawScope = typeof payload.courseScope === "string" ? payload.courseScope : "all";
  const courseScope = (ALLOWED_COURSES.has(rawScope) ? rawScope : "all") as CourseId | "all";
  const mode = payload.mode === "exam_answer" ? "exam_answer" : "study";
  const preferredLang = payload.preferredLang === "en" ? "en" : "ne";

  const history: ChatTurnInput[] = Array.isArray(payload.history)
    ? payload.history
        .filter(
          (item): item is { role: "user" | "assistant"; content: string } =>
            typeof item === "object" &&
            item !== null &&
            ((item as { role?: unknown }).role === "user" ||
              (item as { role?: unknown }).role === "assistant") &&
            typeof (item as { content?: unknown }).content === "string"
        )
        .slice(-6)
        .map((h) => ({
          role: h.role,
          content: h.content.trim().slice(0, 450),
        }))
    : [];

  const { contextText, sources } = retrieveCourseContext(
    rawMessage,
    courseScope,
    7
  );
  const preferEnglish =
    preferredLang === "en" ||
    courseScope === "ep709" ||
    /^[a-zA-Z0-9\s.,?'"()-]+$/.test(rawMessage);

  // If server key is not configured yet, return seamless local grounded excerpts without revealing internals
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        reply: buildLocalFallbackReply(rawMessage, sources, preferEnglish),
        sources,
        engine: "grounded-index",
      },
      { status: 200, headers: SECURITY_HEADERS }
    );
  }

  try {
    const reply = await generateGroundedChatReply({
      message: rawMessage,
      history,
      contextText,
      courseLabel: COURSE_LABELS[courseScope] || COURSE_LABELS.all,
      mode,
      preferredLang,
    });

    return NextResponse.json(
      {
        reply,
        sources,
        engine: "ai-tutor",
      },
      { status: 200, headers: SECURITY_HEADERS }
    );
  } catch {
    // Graceful fallback if free-tier quota temporarily exhausts — never expose upstream errors or keys!
    const fallback = buildLocalFallbackReply(rawMessage, sources, preferEnglish);
    return NextResponse.json(
      {
        reply: `${fallback}\n\n*(${
          preferEnglish
            ? "Note: AI tutor capacity is busy, so verified excerpts from the course index are shown directly."
            : "नोट: AI सर्भर अहिले अत्यधिक व्यस्त भएकाले पाठ्यक्रम भण्डारबाट सिधा प्रमाणित उत्तर देखाइएको छ।"
        })*`,
        sources,
        engine: "grounded-fallback",
      },
      { status: 200, headers: SECURITY_HEADERS }
    );
  }
}
