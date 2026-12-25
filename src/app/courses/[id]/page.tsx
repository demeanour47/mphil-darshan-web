import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ALL_COURSES,
  getCheatingCodeById,
  getCourseById,
  getSyllabusByCourseId,
} from "@/lib/data";
import { CourseReader } from "@/components/CourseReader";

export function generateStaticParams() {
  return ALL_COURSES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return {
    title: `${course.code}: ${course.titleNp} | प्रज्ञा-कोश`,
    description: course.subtitle,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourseById(id);
  const syllabus = getSyllabusByCourseId(id);
  const cheatingCode = getCheatingCodeById(id);
  if (!course || !syllabus || !cheatingCode) {
    notFound();
  }
  return (
    <CourseReader
      course={course}
      syllabus={syllabus}
      cheatingCode={cheatingCode}
    />
  );
}
