import { NextResponse } from "next/server";
import {
  ALL_COURSES,
  getCheatingCodeEnById,
  getCourseEnById,
  getSyllabusEnByCourseId,
} from "@/lib/data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ALL_COURSES.map((c) => ({ id: c.id }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const courseEn = getCourseEnById(id);
  const syllabusEn = getSyllabusEnByCourseId(id);
  const cheatingCodeEn = getCheatingCodeEnById(id);

  if (!courseEn || !syllabusEn || !cheatingCodeEn) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(
    { courseEn, syllabusEn, cheatingCodeEn },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
