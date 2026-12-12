/* The old site had ESG Analytics at /solutions, which is now the list of all solutions. */
import { ContentPage, contentMetadata } from "@/components/ported/content/ContentPage";

export const metadata = contentMetadata("/solutions", "/solutions/esg-analytics");

export default function EsgAnalyticsPage() {
  return <ContentPage path="/solutions" parent={{ label: "Solutions", href: "/solutions" }} />;
}
