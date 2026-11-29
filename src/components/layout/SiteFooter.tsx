import Link from "next/link";
import { CopyrightYear } from "./CopyrightYear";
import {
  BRAND,
  CONTACT_EMAIL,
  LEGAL_LINKS,
  NAV_LINKS,
  SOCIAL_LINKS,
  SUPPORT,
  isEmailConfigured,
} from "@/config/site";

export function SiteFooter() {
  const emailReady = isEmailConfigured();

  return (
    <footer className="stock-ink-deep grain border-t border-ink-line">
      <div className="shell band-tight">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          {/* Brand + contact */}
          <div className="flex flex-col gap-5">
            <Link
              href="/"
              className="wordmark text-lg text-bone transition-opacity hover:opacity-70"
            >
              {BRAND.name}
            </Link>
            <p className="max-w-[34ch] text-sm leading-relaxed text-bone-dim">
              {BRAND.tagline}. Fan Card, Membership and Partnership
              applications are handled by the official team.
            </p>
            <div className="flex flex-col gap-1">
              <span className="voice-data text-2xs text-bone-dim">
                Official address
              </span>
              {emailReady ? (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="link-rule w-fit break-all text-base text-bone"
                >
                  {CONTACT_EMAIL}
                </a>
              ) : (
                <span className="text-base text-bone-dim">
                  Published before launch
                </span>
              )}
              <span className="mt-1 text-sm text-bone-dim">
                {SUPPORT.hours}
              </span>
            </div>
          </div>

          {/* Sitemap */}
          <nav aria-label="Pages" className="flex flex-col gap-4">
            <h2 className="voice-data text-2xs text-bone-dim">Pages</h2>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-bone-dim transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal" className="flex flex-col gap-4">
            <h2 className="voice-data text-2xs text-bone-dim">Legal</h2>
            <ul className="flex flex-col gap-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-bone-dim transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <nav aria-label="Social profiles" className="flex flex-col gap-4">
            <h2 className="voice-data text-2xs text-bone-dim">Follow</h2>
            <ul className="flex flex-col gap-2.5">
              {SOCIAL_LINKS.filter((s) => s.href).map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    rel="noopener noreferrer me"
                    target="_blank"
                    className="text-sm text-bone-dim transition-colors hover:text-bone"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Registration + disclaimer */}
        <div className="mt-14 flex flex-col gap-6 border-t border-ink-line-soft pt-8">
          <p className="max-w-[92ch] text-xs leading-relaxed text-bone-dim">
            Fan Card and Membership benefits apply to eligible events, shows,
            songs and programmes only and are subject to availability,
            territory and the terms of each event. Ticket discounts and
            complimentary tickets are not available for every show. Membership
            places are limited and applications are reviewed individually.
            Partnership activity is subject to written agreement. Terms and
            conditions apply.
          </p>
          <div className="flex flex-col gap-3 text-xs text-bone-dim sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <CopyrightYear /> {BRAND.legalEntity}. All rights reserved.
            </p>
            <p className="voice-data">
              {BRAND.registrationNumber} · {BRAND.registeredAddress}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
