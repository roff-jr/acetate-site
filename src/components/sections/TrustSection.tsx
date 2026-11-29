import Link from "next/link";
import {
  BRAND,
  CONTACT_EMAIL,
  LEGAL_LINKS,
  SUPPORT,
  isEmailConfigured,
} from "@/config/site";
import { TRUST_POINTS, SECURITY_WARNING } from "@/content/trust";
import { CopyButton } from "@/components/apply/CopyButton";

export function TrustSection() {
  const ready = isEmailConfigured();

  return (
    <section id="trust" className="stock-paper grain border-t border-paper-line">
      <div className="shell band">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <h2 className="voice-display max-w-[16ch] text-3xl md:text-4xl">
              Before you pay anything, read this.
            </h2>
            <p className="text-lg leading-relaxed text-graphite-dim">
              You are being asked to pay for a programme run by people you have
              not met. Here is exactly how this works, and what no legitimate
              message from us will ever ask you for.
            </p>

            {/* The official address, isolated so it is unmissable. */}
            <div className="panel flex flex-col gap-3 p-6">
              <span className="voice-data text-2xs text-graphite-dim">
                The only official address
              </span>
              {ready ? (
                <>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="voice-data break-all text-lg text-graphite underline decoration-brass decoration-1 underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <CopyButton
                    value={CONTACT_EMAIL}
                    label="Copy address"
                    className="w-fit"
                  />
                </>
              ) : (
                <p className="text-base text-graphite-dim">
                  Published here before launch. Until then, no address claiming
                  to represent {BRAND.name} should be trusted.
                </p>
              )}
              <p className="mt-1 text-sm text-graphite-dim">
                {SUPPORT.hours} · First reply within {SUPPORT.responseWindow}
              </p>
            </div>

            <p className="border-l-2 border-oxblood bg-paper-sink/60 px-4 py-3 text-sm leading-relaxed text-graphite">
              <strong className="font-semibold">{SECURITY_WARNING}</strong>
            </p>
          </div>

          <div className="flex flex-col gap-10">
            <dl className="grid gap-px bg-graphite/15 sm:grid-cols-2">
              {TRUST_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="flex flex-col gap-2 bg-paper p-6"
                >
                  <dt className="voice-display text-base">{point.title}</dt>
                  <dd className="m-0 text-sm leading-relaxed text-graphite-dim">
                    {point.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-4 border-t border-paper-line pt-8">
              <h3 className="voice-data text-xs text-graphite-dim">
                Policies
              </h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-rule text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="max-w-[64ch] text-sm leading-relaxed text-graphite-dim">
                Secure online payment is not open yet. Payment options are
                confirmed by the official team per country, and the terms that
                apply to your programme are sent in writing before any payment
                is taken.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
