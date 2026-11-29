import { LegalPage } from "@/components/layout/LegalPage";
import { BRAND } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Refunds & Cancellations",
  description: `The refund and cancellation terms for the ${BRAND.name} Fan Card and Membership programmes.`,
  path: "/legal/refunds",
});

export default function RefundsPage() {
  return (
    <LegalPage
      slug="refunds"
      title="Refunds & Cancellations"
      lead="When you can cancel, what is refundable, and how to ask. These terms are confirmed in writing before you pay."
      updated="[DATE]"
      blocks={[
        {
          heading: "Your statutory right to cancel",
          paragraphs: [
            "Where consumer law gives you a right to cancel a distance purchase within a cooling-off period, that right applies and nothing here removes it. [CONFIRM THE COOLING-OFF PERIOD FOR EACH TERRITORY YOU SELL INTO — commonly 14 days in the UK and EU.]",
            "Note that where you ask us to begin providing digital benefits immediately and acknowledge that you lose the right to cancel once they are provided, that right may end early. We will set this out clearly before you pay.",
          ],
        },
        {
          heading: "Fan Card",
          paragraphs: [
            "A Fan Card is a one-time issue. Before your card number has been issued and access granted, you may cancel for a full refund by writing to the official address.",
            "After the card has been issued and digital access granted, refunds are at our discretion except where consumer law requires otherwise. [SET YOUR POLICY HERE.]",
          ],
        },
        {
          heading: "Membership",
          paragraphs: [
            "Membership runs for a term. Before your member number has been issued, you may cancel for a full refund.",
            "After issue, you may cancel at any time; the membership runs to the end of the paid term and is not renewed. Pro-rata refunds for an unused part of a term are [AVAILABLE / NOT AVAILABLE]. [SET YOUR POLICY HERE.]",
          ],
        },
        {
          heading: "If a benefit cannot be provided",
          paragraphs: [
            "Benefits depend on eligible events and releases, and this is stated throughout the site. The absence of a benefit at a particular show or for a particular release is not itself grounds for a refund.",
            "If, across your term, the programme materially fails to provide the benefits confirmed to you, write to support. We will set out your options, which may include an extension of your term or a partial or full refund.",
          ],
        },
        {
          heading: "Cancelled or rescheduled events",
          paragraphs: [
            "Tickets obtained through the programme are governed by the terms of the venue, promoter or ticketing agent for that event, including their refund rules for cancellation or rescheduling.",
            "Where you paid nothing for a complimentary member ticket, there is nothing for us to refund, but we will tell you how the event organiser is handling the change.",
          ],
        },
        {
          heading: "How to request a refund",
          paragraphs: [
            "Write to the official address with the subject line \"Refund request\" and include your name, your card or member number, the date of payment and the reason. We acknowledge requests within [PERIOD] and aim to resolve them within [PERIOD].",
            "Approved refunds are returned to the original payment method where possible.",
          ],
        },
        {
          heading: "Chargebacks",
          paragraphs: [
            "Please contact us before raising a chargeback — most issues are resolved faster directly. A chargeback raised while a programme is active may result in access being suspended until it is resolved.",
          ],
        },
      ]}
    />
  );
}
