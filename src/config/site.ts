/**
 * ============================================================================
 * SITE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *
 * Everything the client needs to rebrand this site lives in this file (or is
 * re-exported from here). Change a value once and it updates everywhere.
 *
 *   1. CONTACT_EMAIL ... the official inbox that receives all applications
 *   2. BRAND .......... the artist / company name used across the whole site
 *   3. SOCIAL / LEGAL . profile links and company registration details
 *
 * Any value may also be supplied by an environment variable at build time so
 * the same codebase can run for staging and production without a code change.
 * See `.env.example`.
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * 1. OFFICIAL CONTACT EMAIL
 *
 *    The live inbox. Change it here (or via NEXT_PUBLIC_CONTACT_EMAIL) and
 *    every mailto link, application template, footer and trust panel follows.
 *    If it is ever set to something that is not a valid address, the UI hides
 *    the broken links and says the address is being finalised, rather than
 *    failing silently.
 * ------------------------------------------------------------------------ */
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "acetate42@outlook.com";

/** Optional secondary inboxes. Fall back to CONTACT_EMAIL when unset. */
export const PARTNERSHIP_EMAIL =
  process.env.NEXT_PUBLIC_PARTNERSHIP_EMAIL ?? CONTACT_EMAIL;
export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? CONTACT_EMAIL;

/** True once a real, routable address has been configured. */
export const isEmailConfigured = (email: string = CONTACT_EMAIL): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

/* ---------------------------------------------------------------------------
 * 2. BRAND
 *
 *    `BRAND.name` is rendered everywhere the artist / company name appears,
 *    including inside the generated email templates and all SEO metadata.
 *    Replace the placeholder with the final name and the whole site updates.
 * ------------------------------------------------------------------------ */
export const BRAND = {
  /**
   * Full display name. Stored in sentence case because it is read inside
   * sentences and inside every generated email ("Hello Acetate,"). The
   * wordmark and the credential set it in caps through CSS (.wordmark),
   * which is a typographic choice rather than a change to the data.
   */
  name: process.env.NEXT_PUBLIC_BRAND_NAME ?? "Acetate",
  /** Short form for tight spaces (nav mark, footer, credential art). */
  shortName: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME ?? "Acetate",
  /** One-line descriptor used in SEO titles and the footer. */
  tagline: "Official Fan Community & Membership Programme",
  /** Canonical production URL — required for correct OG tags and sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  /** Two-letter monogram for the credential artwork and favicon. */
  monogram: process.env.NEXT_PUBLIC_BRAND_MONOGRAM ?? "AC",
  /** Year the community programme opened. Shown in the About section. */
  establishedYear: "[YEAR]",
  /** Registered entity details for the footer and legal pages. */
  legalEntity: "[REGISTERED COMPANY NAME]",
  registrationNumber: "[COMPANY REGISTRATION NUMBER]",
  registeredAddress: "[REGISTERED BUSINESS ADDRESS]",
} as const;

/* ---------------------------------------------------------------------------
 * 3. SOCIAL PROFILES
 *    Set href to "" to hide a row entirely.
 * ------------------------------------------------------------------------ */
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "YouTube", href: "https://youtube.com/" },
  { label: "Spotify", href: "https://open.spotify.com/" },
  { label: "Apple Music", href: "https://music.apple.com/" },
  { label: "TikTok", href: "https://tiktok.com/" },
  { label: "X", href: "https://x.com/" },
] as const;

/* ---------------------------------------------------------------------------
 * 4. NAVIGATION
 *    Order here is the order in the header and the footer sitemap column.
 * ------------------------------------------------------------------------ */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Fan Card", href: "/fan-card" },
  { label: "Membership", href: "/membership" },
  { label: "Partnership", href: "/partnership" },
  { label: "Events", href: "/events" },
  { label: "Music", href: "/music" },
  { label: "Community", href: "/community" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/legal/terms" },
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Refunds & Cancellations", href: "/legal/refunds" },
  { label: "Programme Terms", href: "/legal/programme-terms" },
] as const;

/* ---------------------------------------------------------------------------
 * 5. SUPPORT
 * ------------------------------------------------------------------------ */
export const SUPPORT = {
  /** Shown beside the contact address so expectations are set up front. */
  responseWindow: "2–3 business days",
  hours: "Monday to Friday, 09:00–18:00 [TIMEZONE]",
  /** Optional. Leave "" to hide the phone row. */
  phone: "",
} as const;
