/**
 * ============================================================================
 * PROGRAMMES — FAN CARD / MEMBERSHIP / PARTNERSHIP
 * ============================================================================
 * Every price, benefit, condition and email template is defined here. Edit a
 * value once and it updates the homepage, the programme page, the rate card,
 * the application dialog and the generated email in one go.
 *
 *   PRICES ...... each programme's `price` + `priceNote`
 *   BENEFITS .... each programme's `benefits[]`
 *   CONDITIONS .. each programme's `conditions[]` (the eligibility small print)
 *   EMAIL ....... each programme's `application.subject` / `.body`
 * ============================================================================
 */

import { BRAND } from "@/config/site";

export type ProgramId = "fan-card" | "membership" | "partnership";

export type Benefit = {
  /** Short, scannable benefit title. */
  title: string;
  /** One sentence of plain-language detail. Keep conditions honest. */
  detail: string;
};

export type Program = {
  id: ProgramId;
  /** Nav + heading label. */
  name: string;
  /** Who this is for, in the visitor's own words. */
  audience: string;
  /** Short positioning line used on cards and the rate card. */
  summary: string;
  /** Longer introduction used at the top of the programme page. */
  intro: string;
  /** ---- PRICE: edit these two fields to set pricing ---- */
  price: string;
  priceNote: string;
  /** Marks the recommended option on the rate card. */
  recommended?: boolean;
  /** Short reason the option is recommended. Must stay factual. */
  recommendedReason?: string;
  /** ---- BENEFITS: add, remove or reorder freely ---- */
  benefits: Benefit[];
  /** ---- CONDITIONS: the eligibility and availability small print ---- */
  conditions: string[];
  /** Primary call to action label. */
  cta: string;
  /** What the visitor receives after applying. */
  afterApplying: string[];
  /** Pre-filled email for this programme. */
  application: {
    subject: string;
    body: string;
    /** Field names the visitor should complete. Rendered as a checklist. */
    required: string[];
  };
};

/* ---------------------------------------------------------------------------
 * FAN CARD
 * ------------------------------------------------------------------------ */
const fanCard: Program = {
  id: "fan-card",
  name: "Fan Card",
  audience: "For listeners who want to be officially connected.",
  summary:
    "The entry point into the community, and the credential that makes you eligible to apply for Membership.",
  intro: `The Fan Card is how you become officially recognised as part of the ${BRAND.name} community. It gives you a verified fan identity, discounted access to eligible shows, and first sight of selected music and announcements before they reach the general public. It is also the credential that makes you eligible to apply for the Membership programme.`,
  price: "[PRICE]",
  priceNote: "One-time issue fee. Payment options are confirmed by email.",
  cta: "GET YOUR FAN CARD",
  benefits: [
    {
      title: "Eligibility to apply for Membership",
      detail:
        "Holding a Fan Card makes you eligible to submit a Membership application. It does not guarantee acceptance.",
    },
    {
      title: "Up to 80% off eligible tickets",
      detail:
        "Discounts of up to 80% on tickets for participating shows. The exact discount varies by event, promoter and territory.",
    },
    {
      title: "Early access to selected unreleased songs",
      detail:
        "Private listening links for selected tracks ahead of release, shared at the artist's discretion.",
    },
    {
      title: "Announcements before the general public",
      detail:
        "Tour dates, releases and community news reach cardholders first, where scheduling allows.",
    },
    {
      title: "Fan-only content",
      detail:
        "Access to a selected library of studio footage, photography and written notes kept outside public channels.",
    },
    {
      title: "Priority show information",
      detail:
        "Advance notice of on-sale times and venue details for upcoming shows and events.",
    },
    {
      title: "Community updates",
      detail:
        "A regular cardholder briefing covering what the community is working on next.",
    },
    {
      title: "Digital Fan Card",
      detail:
        "Your card is issued digitally with a unique number you can present where it is accepted.",
    },
    {
      title: "Personalised fan profile",
      detail:
        "A fan identity recorded under your name and card number for recognition across the programme.",
    },
    {
      title: "Consideration for future opportunities",
      detail:
        "Cardholders are considered first for new fan opportunities as the programme grows.",
    },
  ],
  conditions: [
    "Benefits apply to eligible events, shows, songs and programmes only. Not every show or release participates.",
    "Ticket discounts depend on the venue, promoter, territory and remaining inventory, and are subject to availability.",
    "Early access to music is offered at the artist's discretion and may be limited by release schedules or licensing.",
    "A Fan Card makes you eligible to apply for Membership. It does not include Membership benefits.",
    "Cards are issued to one named individual and are not transferable.",
  ],
  afterApplying: [
    "A reply confirming your details and the payment options available in your country.",
    "A payment confirmation and your unique Fan Card number once payment has cleared.",
    "Your digital Fan Card, fan profile details and access instructions for cardholder content.",
  ],
  application: {
    subject: "Fan Card Request – [Full Name]",
    required: [
      "Full Name",
      "Country",
      "Email Address",
      "Phone Number",
      "Fan Card Package",
      "Preferred Payment Method",
    ],
    body: `Hello ${BRAND.name},

I would like to purchase/apply for a Fan Card.

Full Name:
Country:
Email Address:
Phone Number:
Fan Card Package:
Preferred Payment Method:

Please send me the payment and next-step instructions.

Thank you.`,
  },
};

/* ---------------------------------------------------------------------------
 * MEMBERSHIP
 * ------------------------------------------------------------------------ */
const membership: Program = {
  id: "membership",
  name: "Membership",
  audience: "For the people closest to the work.",
  summary:
    "The inner programme: complimentary access to eligible shows, a seat in the listening group, and a direct line to the community's work.",
  intro: `Membership is the closest tier in the ${BRAND.name} community. Members receive complimentary access to eligible shows rather than discounts, are invited to hear and respond to unreleased material as part of a selected review group, and are given access to selected donation and charity programmes the community supports. Places are limited and each application is reviewed individually.`,
  price: "[PRICE]",
  priceNote: "Per membership term. Payment options are confirmed by email.",
  recommended: true,
  recommendedReason:
    "The widest access of the three — complimentary tickets where available, plus the listening group and community programmes.",
  cta: "JOIN MEMBERSHIP",
  benefits: [
    {
      title: "Complimentary tickets to eligible shows",
      detail:
        "Members receive free entry to participating shows, subject to event availability and allocation.",
    },
    {
      title: "3 additional complimentary tickets",
      detail:
        "For selected eligible shows, members may claim up to 3 further tickets for guests, subject to availability.",
    },
    {
      title: "Access to donation and charity programmes",
      detail:
        "Free access to selected community initiatives the programme runs or takes part in.",
    },
    {
      title: "A seat in the listening group",
      detail:
        "Opportunity to join a selected review group that hears new and unreleased songs and sends feedback directly.",
    },
    {
      title: "Early access to unreleased music",
      detail:
        "Private listening for selected tracks ahead of release, earlier than the cardholder tier where possible.",
    },
    {
      title: "Priority access to selected events",
      detail:
        "First claim on allocations for members-only and capacity-limited events.",
    },
    {
      title: "Members-only announcements",
      detail:
        "News shared with members before any other tier, including the Fan Card community.",
    },
    {
      title: "Member recognition",
      detail:
        "Your name is recorded in the member register and recognised in selected community materials.",
    },
    {
      title: "Behind-the-scenes access",
      detail:
        "Selected rehearsal, studio and production material kept entirely inside the member tier.",
    },
    {
      title: "Community experiences",
      detail:
        "Invitations to member gatherings, listening sessions and meet opportunities where they are held.",
    },
    {
      title: "Priority consideration",
      detail:
        "Members are considered first for selected fan opportunities across the programme.",
    },
  ],
  conditions: [
    "Complimentary tickets and the 3 additional tickets are subject to event availability, venue capacity, territory and allocation. They are not guaranteed for every show.",
    "Benefits apply to eligible, participating events, songs and programmes only.",
    "The listening group is a selected group. Membership does not automatically include a place in it.",
    "Applications are reviewed individually and places in the programme are limited.",
    "Membership is issued to one named individual and is not transferable.",
    "Members are asked to keep unreleased material private. Sharing it may end the membership.",
  ],
  afterApplying: [
    "A reply confirming your eligibility and the payment options available in your country.",
    "A verification step so the membership is issued to the correct named person.",
    "Your member number, member register entry and access instructions for member-only channels.",
  ],
  application: {
    subject: "Membership Application – [Full Name]",
    required: [
      "Full Name",
      "Country",
      "Email Address",
      "Phone Number",
      "Membership Package",
      "Fan Card Number (if applicable)",
    ],
    body: `Hello ${BRAND.name},

I would like to join the ${BRAND.name} Membership Program.

Full Name:
Country:
Email Address:
Phone Number:
Membership Package:
Fan Card Number (if applicable):

Please send me the membership payment and verification instructions.

Thank you.`,
  },
};

/* ---------------------------------------------------------------------------
 * PARTNERSHIP
 * ------------------------------------------------------------------------ */
const partnership: Program = {
  id: "partnership",
  name: "Partnership",
  audience:
    "For brands, businesses, promoters, creators and organisations.",
  summary:
    "A commercial conversation, not a fan subscription. Collaboration across releases, shows, campaigns and co-branded work.",
  intro: `Partnership is how companies and organisations work with ${BRAND.name} commercially. It covers brand collaborations, event and promotional partnerships, sponsorship, release and campaign work, and longer-term strategic relationships. Every partnership is scoped individually around what both sides are trying to achieve, and all collaborations are subject to approval.`,
  price: "[CONTACT US]",
  priceNote: "Scoped per partnership. Share your proposal to begin.",
  cta: "DISCUSS A PARTNERSHIP",
  benefits: [
    {
      title: "Brand collaboration",
      detail:
        "Joint work connecting your brand to the community through approved formats.",
    },
    {
      title: "Promotional partnerships",
      detail:
        "Coordinated promotional activity across the channels available to each side.",
    },
    {
      title: "Event and show partnerships",
      detail:
        "Involvement in eligible shows and events as a named partner.",
    },
    {
      title: "Sponsorship",
      detail:
        "Sponsorship of selected shows, releases or community initiatives.",
    },
    {
      title: "Music release collaborations",
      detail:
        "Partner involvement around a specific release, where the release schedule allows.",
    },
    {
      title: "Campaign collaborations",
      detail:
        "Shared campaigns built to a defined brief, timeline and set of deliverables.",
    },
    {
      title: "Exclusive promotional opportunities",
      detail:
        "Selected opportunities offered to partners before any open approach.",
    },
    {
      title: "Access to partnership events",
      detail:
        "Invitations to selected industry and partner events connected to the programme.",
    },
    {
      title: "Brand visibility",
      detail:
        "Visibility through approved campaigns and materials, agreed in writing in advance.",
    },
    {
      title: "Co-branded projects",
      detail:
        "Projects carrying both identities, scoped and approved before launch.",
    },
    {
      title: "Content collaboration",
      detail:
        "Jointly produced content for the channels agreed in the partnership.",
    },
    {
      title: "Strategic relationships",
      detail:
        "Longer-term arrangements that run across more than one release or campaign cycle.",
    },
    {
      title: "Priority consideration",
      detail:
        "Existing partners are considered first for future collaboration opportunities.",
    },
  ],
  conditions: [
    "All partnership activity is subject to approval, written agreement and the availability of the artist and the community programme.",
    "Nothing on this page is an offer or a commitment to a specific campaign, placement, deliverable or result.",
    "Partnership is a commercial arrangement. It is not a fan subscription and does not include Fan Card or Membership benefits unless agreed separately.",
    "Opportunities vary by territory, release schedule and the nature of the proposal.",
  ],
  afterApplying: [
    "An acknowledgement of your enquiry and confirmation of who will handle it.",
    "An introductory call or written exchange to understand scope, timing and budget.",
    "A written proposal and agreement covering deliverables, approvals and terms before any activity begins.",
  ],
  application: {
    subject: "Partnership Inquiry – [Company/Name]",
    required: [
      "Name",
      "Company/Organization",
      "Country",
      "Email",
      "Phone",
      "Partnership Type",
      "Brief Description of Proposal",
      "Budget/Investment Range (optional)",
      "Preferred Contact Method",
    ],
    body: `Hello ${BRAND.name},

I am interested in discussing a partnership with ${BRAND.name}.

Name:
Company/Organization:
Country:
Email:
Phone:
Partnership Type:
Brief Description of Proposal:
Budget/Investment Range (optional):
Preferred Contact Method:

Please let me know the next steps.

Thank you.`,
  },
};

export const PROGRAMS: Record<ProgramId, Program> = {
  "fan-card": fanCard,
  membership,
  partnership,
};

/** Fan-facing tiers, in order of access. Partnership is deliberately separate. */
export const FAN_PROGRAMS = [fanCard, membership];
export const ALL_PROGRAMS = [fanCard, membership, partnership];

export const getProgram = (id: ProgramId): Program => PROGRAMS[id];

/* ---------------------------------------------------------------------------
 * PARTNERSHIP CATEGORIES
 * ------------------------------------------------------------------------ */
export const PARTNERSHIP_CATEGORIES = [
  {
    name: "Brand Partnership",
    for: "Consumer and lifestyle brands",
    detail:
      "Long-form association between a brand and the community, built on approved campaigns and co-branded work rather than one-off placement.",
    examples: ["Co-branded campaigns", "Product collaborations", "Brand integration in approved content"],
  },
  {
    name: "Event Partnership",
    for: "Promoters, venues and festivals",
    detail:
      "Partner involvement in eligible shows and events, from a single date to a routed run, including on-site presence and audience activation.",
    examples: ["Named show partner", "Venue and festival activations", "On-site hospitality"],
  },
  {
    name: "Media Partnership",
    for: "Publishers, broadcasters and platforms",
    detail:
      "Editorial and distribution collaboration around releases, campaigns and community moments, agreed on a per-project basis.",
    examples: ["Premiere and exclusive windows", "Editorial features", "Platform campaigns"],
  },
  {
    name: "Promotional Partnership",
    for: "Agencies, creators and marketing teams",
    detail:
      "Shorter, defined promotional activity built to a brief, with clear deliverables and a fixed timeline on both sides.",
    examples: ["Campaign pushes", "Creator collaborations", "Cross-channel promotion"],
  },
  {
    name: "Strategic Partnership",
    for: "Organisations and long-term collaborators",
    detail:
      "Multi-cycle relationships that run across more than one release or campaign, including commercial, community and charitable work.",
    examples: ["Multi-release agreements", "Community and charity programmes", "Commercial ventures"],
  },
] as const;

/* ---------------------------------------------------------------------------
 * APPLICATION FLOW — CHOOSE → CONTACT → CONFIRM
 * ------------------------------------------------------------------------ */
export const APPLICATION_STEPS = [
  {
    step: "01",
    title: "Choose your package",
    detail:
      "Read what each programme includes and pick the one that matches how close you want to be.",
  },
  {
    step: "02",
    title: "Send your request",
    detail:
      "Open the application for that programme. The subject line and message are written for you — fill in your details and send.",
  },
  {
    step: "03",
    title: "Receive confirmation",
    detail:
      "The official team replies with payment options and next steps, then issues your card, membership or partnership agreement.",
  },
] as const;
