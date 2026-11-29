/**
 * FAQ — grouped so visitors can find their own question quickly.
 * Answers must stay accurate. If a benefit is conditional, say so here too.
 */
import { BRAND, SUPPORT } from "@/config/site";

export type FaqItem = { q: string; a: string };
export type FaqGroup = { group: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    group: "Fan Card",
    items: [
      {
        q: "What is the Fan Card?",
        a: `The Fan Card is the official entry point into the ${BRAND.name} community. It gives you a verified fan identity and card number, discounted access to eligible shows, early access to selected music, and announcements ahead of the general public. It is also the credential that makes you eligible to apply for Membership.`,
      },
      {
        q: "Who can get a Fan Card?",
        a: "Anyone who can complete the application and make a payment in their country. Cards are issued to one named individual. If you are under the age of majority where you live, a parent or guardian should apply on your behalf.",
      },
      {
        q: "What are the Fan Card benefits?",
        a: "Eligibility to apply for Membership, up to 80% off tickets for participating shows, early access to selected unreleased songs, announcements before the general public, fan-only content, priority show information, community updates, a digital card with a unique number, a personalised fan profile, and consideration for future fan opportunities. Benefits apply to eligible events, shows, songs and programmes only.",
      },
      {
        q: "How do the show ticket discounts work?",
        a: "At participating shows, cardholders can access discounts of up to 80% on eligible tickets. The exact discount is set per event and depends on the venue, promoter, territory and how much inventory is allocated to the programme. You will be told the discount and how to claim it in the show announcement. Not every show participates.",
      },
    ],
  },
  {
    group: "Membership",
    items: [
      {
        q: "How do I become a member?",
        a: "Open the Membership application, complete the pre-written email with your details and send it to the official address. The team reviews your application, confirms the payment options available in your country, verifies your identity as the named member, and then issues your member number and access instructions.",
      },
      {
        q: "Can I join Membership without a Fan Card?",
        a: "The Fan Card is the intended route in, and cardholders are reviewed first. If you do not hold a card, you can still apply — note it in your message and the team will tell you whether a card is required in your case. Leave the Fan Card Number field blank if you do not have one.",
      },
      {
        q: "How do the free membership tickets work?",
        a: "For eligible, participating shows, members receive complimentary entry rather than a discount. Allocations are finite: each show has a set number of places for the programme, released in the order applications are received. Free tickets are subject to event availability, venue capacity and territory, and are not guaranteed for every show.",
      },
      {
        q: "What are the 3 additional tickets?",
        a: "For selected eligible shows, a member may claim up to 3 further complimentary tickets for guests, on top of their own. These are offered where the allocation for that show allows it, are confirmed in writing before the event, and are subject to availability. They are not available at every show.",
      },
      {
        q: "How do I access unreleased music?",
        a: "Eligible cardholders and members receive private listening links by email. Members may also be invited into a selected review group that hears material earlier and sends feedback directly. Access is offered at the artist's discretion and may be limited by release schedules or licensing. Members are asked to keep this material private.",
      },
    ],
  },
  {
    group: "Partnership",
    items: [
      {
        q: "What is Partnership?",
        a: `Partnership is the commercial route into working with ${BRAND.name}. It covers brand collaborations, event and promotional partnerships, sponsorship, release and campaign work, and longer-term strategic relationships. It is not a fan subscription and does not include Fan Card or Membership benefits unless that is agreed separately.`,
      },
      {
        q: "Who can become a partner?",
        a: "Individuals, brands, businesses, creators, organisations, promoters, venues, media and platforms. Each enquiry is assessed on the proposal itself — scope, timing, fit and what both sides are trying to achieve — rather than on size alone.",
      },
      {
        q: "What happens after a partnership enquiry?",
        a: "You receive an acknowledgement naming who will handle it, then an introductory call or written exchange to understand scope, timing and budget. If there is a fit, a written proposal and agreement follow. No activity begins before terms are agreed in writing.",
      },
    ],
  },
  {
    group: "Applying, payment and confirmation",
    items: [
      {
        q: "How do I contact the team?",
        a: `Every application and enquiry goes to the official address shown on this site. Use the application buttons and the subject line and message are prepared for you. Support hours are ${SUPPORT.hours}.`,
      },
      {
        q: "How long does an application take?",
        a: `You should receive a first reply within ${SUPPORT.responseWindow}. Fan Card issue usually completes shortly after payment clears. Membership takes longer because each application is reviewed and verified individually. Partnership timelines depend on the scope of the proposal.`,
      },
      {
        q: "How do I receive my Fan Card or Membership confirmation?",
        a: "By email, to the address you applied from. Fan Cards are issued digitally with a unique card number. Membership confirmation includes your member number, your register entry and access instructions for member-only channels. Keep the confirmation email — it is your proof of issue.",
      },
      {
        q: "What payment methods are available?",
        a: "Payment options depend on your country, so they are confirmed in the reply to your application rather than listed here. After submitting your request, the official team will provide the available payment options and next steps. You will never be asked to send a card number, CVV, PIN or password by email.",
      },
      {
        q: "Are ticket benefits available for every show?",
        a: "No. Ticket benefits apply to eligible, participating shows only. Whether a show participates depends on the venue, the promoter, the territory and the allocation agreed for that date. Each show announcement states which benefits apply to it.",
      },
      {
        q: "Can I get a refund?",
        a: "Refund and cancellation terms are set out in the Refunds & Cancellations policy and are confirmed in writing before you pay. If a programme cannot deliver what was confirmed to you, contact support and the team will set out your options.",
      },
    ],
  },
];

/** Flat list for structured data and search. */
export const FAQ_FLAT: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);
