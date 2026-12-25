import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  const hits = buildSearchIndex();
  return NextResponse.json(hits, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
