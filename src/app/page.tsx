import { Hero } from "@/components/sections/Hero";
import { Definition } from "@/components/sections/Definition";
import { ProgramsOverview } from "@/components/sections/ProgramsOverview";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { RateCard } from "@/components/sections/RateCard";
import { ApplicationFlow } from "@/components/sections/ApplicationFlow";
import { MusicSection } from "@/components/sections/MusicSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { Faq } from "@/components/sections/Faq";
import { TrustSection } from "@/components/sections/TrustSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { organizationSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Structured data is static, trusted content generated at build time.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <Hero />
      <Definition />
      <ProgramsOverview />
      <WhyJoin />
      <RateCard />
      <ApplicationFlow />
      <MusicSection />
      <EventsSection limit={3} />
      <Testimonials />
      <CommunitySection />
      <Faq limitGroups={2} />
      <TrustSection />
      <FinalCta />
    </>
  );
}
