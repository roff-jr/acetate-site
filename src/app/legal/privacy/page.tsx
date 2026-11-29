import { LegalPage } from "@/components/layout/LegalPage";
import { BRAND } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${BRAND.legalEntity} collects, uses and protects the personal information you provide when you apply for a Fan Card, Membership or Partnership.`,
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      slug="privacy"
      title="Privacy Policy"
      lead="What we collect when you apply, why we need it, how long we keep it, and the control you have over it."
      updated="[DATE]"
      blocks={[
        {
          heading: "Who is responsible for your data",
          paragraphs: [
            `${BRAND.legalEntity}, ${BRAND.registeredAddress}, registration ${BRAND.registrationNumber}, is the controller of the personal data described here. [APPOINT A DATA PROTECTION CONTACT AND NAME THEM HERE.]`,
          ],
        },
        {
          heading: "What we collect",
          paragraphs: [
            "We collect only what we need to issue and administer your programme. Because applications arrive by email, we receive whatever you choose to put in your message.",
          ],
          list: [
            "Identity and contact details: name, country, email address, telephone number.",
            "Programme details: the package you applied for and, for Membership, your Fan Card number.",
            "For partnerships: company or organisation name, role, proposal details and any budget range you share.",
            "Correspondence: the emails you send us and our replies.",
            "Payment records: confirmation that a payment was made and by which method. [CONFIRM WHAT YOUR PAYMENT PROVIDER PASSES BACK — do not store card details yourself.]",
          ],
        },
        {
          heading: "What we do not ask for",
          paragraphs: [
            "We never ask for passwords, bank PINs, full card numbers, CVV codes or identity documents by email, and you should never send them to us. If we receive such information unprompted we will delete it.",
          ],
        },
        {
          heading: "Why we are allowed to use it",
          paragraphs: [
            "We process your data to perform the contract between us (issuing and running your programme), to meet legal obligations such as tax and accounting records, and, where you have agreed, to send you community updates. [CONFIRM THE LAWFUL BASES THAT APPLY IN YOUR JURISDICTION.]",
            "You can withdraw consent to community updates at any time without affecting your programme.",
          ],
        },
        {
          heading: "Who we share it with",
          paragraphs: [
            "We share data only where it is necessary to run the programme: our email provider, our payment provider, and, where you claim tickets, the venue or ticketing agent for that event so your entry can be honoured.",
            "We do not sell your personal data. [LIST YOUR ACTUAL PROCESSORS HERE ONCE CHOSEN, INCLUDING THEIR LOCATIONS.]",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "We keep application and membership records for as long as your programme is active and then for [RETENTION PERIOD] to meet legal and accounting obligations. Unsuccessful applications are deleted after [RETENTION PERIOD].",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "Depending on where you live you may have the right to access the data we hold about you, correct it, delete it, restrict or object to how we use it, receive a copy in a portable form, and complain to your data protection authority.",
            "To exercise any of these, write to the official address on this site and we will respond within [STATUTORY PERIOD].",
          ],
        },
        {
          heading: "Cookies and analytics",
          paragraphs: [
            "This site currently sets no tracking or advertising cookies and runs no third-party analytics. If that changes, this policy will be updated and a consent banner added before any non-essential cookie is set. [UPDATE THIS SECTION WHEN YOU ADD ANALYTICS — SEE docs/INTEGRATIONS.md.]",
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "Access to application records is limited to the people who administer the programme. Email is not a secure channel, which is why we never ask for sensitive financial or identity data through it.",
            "If a breach affects your data and presents a risk to you, we will notify you and the relevant authority as required by law.",
          ],
        },
      ]}
    />
  );
}
