import { LegalPage } from "@/components/layout/LegalPage";
import { BRAND } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `The terms governing use of the ${BRAND.name} website and the Fan Card, Membership and Partnership programmes.`,
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      slug="terms"
      title="Terms & Conditions"
      lead={`The terms on which ${BRAND.legalEntity} provides this website and the Fan Card, Membership and Partnership programmes.`}
      updated="[DATE]"
      blocks={[
        {
          heading: "Who these terms are between",
          paragraphs: [
            `This website and the community programmes are operated by ${BRAND.legalEntity}, registered as ${BRAND.registrationNumber} at ${BRAND.registeredAddress} ("we", "us"). By applying for a Fan Card, a Membership or a Partnership you agree to these terms.`,
            "If you do not agree to these terms, do not submit an application.",
          ],
        },
        {
          heading: "Eligibility",
          paragraphs: [
            "You must be at least [MINIMUM AGE] years old to hold a Fan Card or Membership in your own name. If you are below the age of majority where you live, a parent or legal guardian must apply on your behalf and will be the contracting party.",
            "Programmes may not be available in every country. We may decline an application where we cannot lawfully provide the programme in your territory.",
          ],
        },
        {
          heading: "Applications and acceptance",
          paragraphs: [
            "Submitting an application is an offer to purchase, not a completed purchase. A programme begins only when we confirm acceptance in writing and payment has cleared.",
            "We review each Membership application individually and places are limited. We may decline an application and will say so. Partnership enquiries are subject to a separate written agreement.",
          ],
        },
        {
          heading: "What the benefits are, and are not",
          paragraphs: [
            "Benefits apply to eligible events, shows, songs and programmes only. Whether a benefit applies depends on the venue, the promoter, the territory, the release schedule and the allocation agreed for that specific event or release.",
            "Ticket discounts of up to 80% and complimentary member tickets, including the 3 additional complimentary tickets for selected shows, are subject to availability and allocation and are not guaranteed for any particular event.",
            "Early access to unreleased music is offered at the artist's discretion and may be withdrawn or limited by release schedules or licensing.",
          ],
          list: [
            "No benefit is a guarantee of entry to any specific event.",
            "No benefit has a cash value and none may be resold or transferred.",
            "We may substitute a benefit of equivalent character where it cannot be provided.",
          ],
        },
        {
          heading: "Your account, card and membership",
          paragraphs: [
            "A Fan Card and a Membership are issued to one named individual and are not transferable. You are responsible for keeping your card number and access credentials confidential.",
            "Unreleased material and member-only content are provided for your personal use. Recording, copying, sharing or publishing them is a breach of these terms and may result in the programme being ended without refund.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "Prices are confirmed in writing before payment is taken. Payment options vary by country and are provided by us after your application. Online checkout is not currently available on this site.",
            "We will never ask you for a full card number, CVV, PIN, password or identity document by email. Any message that does is not from us.",
          ],
        },
        {
          heading: "Changes, suspension and ending a programme",
          paragraphs: [
            "We may change the benefits of a programme where that is necessary for operational, legal or commercial reasons. Where a change materially reduces the benefits you paid for, we will tell you and set out your options, including a refund where required.",
            "We may suspend or end a programme where these terms are breached, where payment is reversed, or where conduct at an event or in the community is unlawful or seriously disruptive.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "Nothing in these terms limits liability that cannot lawfully be limited, including for death or personal injury caused by negligence or for fraud.",
            "Subject to that, our total liability in connection with a programme is limited to the amount you paid for it in the [12] months before the claim. [CONFIRM WITH COUNSEL — this cap must comply with consumer law in each territory you sell into.]",
            "We are not responsible for the acts or omissions of venues, promoters, ticketing agents or third-party platforms.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the law of [JURISDICTION] and the courts of [JURISDICTION] have exclusive jurisdiction, without affecting any statutory consumer rights you have where you live.",
          ],
        },
      ]}
    />
  );
}
