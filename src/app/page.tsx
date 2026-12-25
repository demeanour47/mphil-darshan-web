import { ALL_COURSES, MANIFEST } from "@/lib/data";
import { HomeDashboardClient } from "@/components/HomeDashboardClient";

export default function HomePage() {
  return <HomeDashboardClient courses={ALL_COURSES} manifest={MANIFEST} />;
}
