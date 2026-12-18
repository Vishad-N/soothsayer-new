import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { StrategyToScale } from "@/components/StrategyToScale";
import { Capabilities } from "@/components/Capabilities";
import { Expertise } from "@/components/Expertise";
import { ImpactStats } from "@/components/ImpactStats";
import { BusinessImpact } from "@/components/BusinessImpact";
import { AuGENT } from "@/components/AuGENT";
import { Testimonials } from "@/components/Testimonials";
import { TESTIMONIALS } from "@/data/content";
import { AIInAction } from "@/components/AIInAction";
import { CustomerStories } from "@/components/CustomerStories";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { JsonLd, websiteLd } from "@/lib/schema";

/** Section order follows the Figma frame top to bottom. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <StrategyToScale />
        <Capabilities />
        <Expertise />
        <ImpactStats />
        <BusinessImpact />
        <AuGENT />
        <Testimonials items={TESTIMONIALS.slice(0, 4)} more={{ label: "More", href: "/about#testimonials" }} />
        <AIInAction />
        <CustomerStories />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
