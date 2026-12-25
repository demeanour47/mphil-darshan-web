import { ALL_COURSE_SUMMARIES, MANIFEST } from "@/lib/data";
import { HomeDashboardClient } from "@/components/HomeDashboardClient";

export default function HomePage() {
  return <HomeDashboardClient courses={ALL_COURSE_SUMMARIES} manifest={MANIFEST} />;
}
