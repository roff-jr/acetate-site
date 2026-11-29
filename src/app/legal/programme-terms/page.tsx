import { LegalPage } from "@/components/layout/LegalPage";
import { BRAND } from "@/config/site";
import { PROGRAMS } from "@/content/programs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Programme Terms",
  description: `The specific conditions attached to Fan Card, Membership and Partnership benefits with ${BRAND.name}, including ticket eligibility and availability.`,
  path: "/legal/programme-terms",
});

export default function ProgrammeTermsPage() {
  return (
    <LegalPage
      slug="programme-terms"
      title="Programme Terms"
      lead="The conditions attached to each benefit, collected in one place. The same conditions appear on each programme page."
      updated="[DATE]"
      blocks={[
        {
          heading: "What “eligible” means",
          paragraphs: [
            "Throughout this site, benefits are described as applying to eligible or participating events, shows, songs and programmes. A show, release or initiative is eligible when it has been confirmed as part of the community programme for that cycle.",
            "Eligibility is decided per event and per release, and depends on the venue, the promoter, the territory, the release schedule and the allocation agreed for it. Each announcement states which benefits apply to it.",
          ],
        },
        {
          heading: "Fan Card conditions",
          paragraphs: ["These conditions apply to every Fan Card benefit."],
          list: [...PROGRAMS["fan-card"].conditions],
        },
        {
          heading: "Membership conditions",
          paragraphs: ["These conditions apply to every Membership benefit."],
          list: [...PROGRAMS.membership.conditions],
        },
        {
          heading: "Partnership conditions",
          paragraphs: [
            "Partnership activity is governed by the written agreement for that partnership. The following apply to the information published on this site.",
          ],
          list: [...PROGRAMS.partnership.conditions],
        },
        {
          heading: "Ticket allocations",
          paragraphs: [
            "Each eligible show has a finite number of discounted and complimentary places for the programme. They are released in the order claims are received and can be exhausted before every member has claimed.",
            "The 3 additional complimentary tickets are offered for selected eligible shows only, where that show's allocation allows it, and are confirmed in writing before the event.",
          ],
        },
        {
          heading: "Unreleased music",
          paragraphs: [
            "Access to unreleased material is personal, revocable and offered at the artist's discretion. Recording, copying, sharing, publishing or describing the material publicly is a breach of the programme terms and may end your programme without refund.",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "We may update these terms. Where a change materially reduces the benefits you have paid for, we will contact you and set out your options. The date at the top of this page shows when it last changed.",
          ],
        },
      ]}
    />
  );
}
