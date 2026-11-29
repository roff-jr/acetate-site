import { CONTACT_EMAIL, SUPPORT, BRAND } from "@/config/site";

/** TRUST & SECURITY — what the visitor needs to know before paying. */
export const TRUST_POINTS = [
  {
    title: "One official address",
    detail: `Every application and payment instruction comes from ${CONTACT_EMAIL}. Treat any other address claiming to represent ${BRAND.name} as unverified, and forward it to support.`,
  },
  {
    title: "Nothing sensitive by email",
    detail:
      "You will never be asked for a card number, CVV, PIN, password, or a photo of an identity document by email. Any message that asks for these is not from this programme.",
  },
  {
    title: "Payment options confirmed by a person",
    detail:
      "Online checkout is not open yet. After submitting your request, the official team will provide the available payment options and next steps for your country.",
  },
  {
    title: "Written terms before you pay",
    detail:
      "The programme terms, what is eligible, and the refund and cancellation policy are confirmed in writing before any payment is taken.",
  },
  {
    title: "Support with a stated response time",
    detail: `Support operates ${SUPPORT.hours} and aims to reply within ${SUPPORT.responseWindow}. If you have paid and not heard back, contact support and reference your application subject line.`,
  },
  {
    title: "Your data stays in the programme",
    detail:
      "Application details are used to issue and administer your card, membership or partnership, and to contact you about it. They are not sold. See the Privacy Policy for the full statement.",
  },
] as const;

export const PAYMENT_NOTICE =
  "After submitting your request, our official team will provide the available payment options and next steps.";

export const SECURITY_WARNING =
  "Never send passwords, bank PINs, full card numbers, CVV codes or identity documents by email. No one from this programme will ever ask you for them.";
