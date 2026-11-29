import { PageHeader } from "@/components/layout/PageHeader";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { FinalCta } from "@/components/sections/FinalCta";
import { COMMUNITY_DISCLAIMER } from "@/content/community";
import { BRAND } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community & charity",
  description: `Community projects, donation programmes, charity events and volunteer opportunities connected to the ${BRAND.name} community. Members receive free access to selected donation and charity programmes.`,
  path: "/community",
});

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        title="What the community does when it is not at a show."
        lead="Donation programmes, charity events, community projects and volunteer roles. Members receive free access to selected programmes as part of their membership."
        breadcrumb={[{ label: "Community", href: "/community" }]}
      />
      <CommunitySection showIntro={false} />

      <section className="stock-paper grain border-t border-paper-line">
        <div className="shell band-tight">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
            <h2 className="voice-display text-2xl md:text-3xl">
              How we talk about this work
            </h2>
            <div className="flex flex-col gap-5">
              <p className="text-lg leading-relaxed text-graphite-dim">
                {COMMUNITY_DISCLAIMER}
              </p>
              <p className="max-w-[68ch] text-base leading-relaxed text-graphite-dim">
                No figure, total or outcome is published on this site unless it
                has been verified. Participating organisations are named only
                once an arrangement is in place and they have agreed to be
                named. If an initiative does not go ahead, that is published
                too.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
