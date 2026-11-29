import { PageHeader } from "@/components/layout/PageHeader";
import { ApplicationInstructions } from "@/components/apply/ApplicationInstructions";
import { CopyButton } from "@/components/apply/CopyButton";
import { TrustSection } from "@/components/sections/TrustSection";
import { ALL_PROGRAMS } from "@/content/programs";
import {
  BRAND,
  CONTACT_EMAIL,
  SUPPORT,
  isEmailConfigured,
} from "@/config/site";
import { buildSupportMailto } from "@/lib/email";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & applications",
  description: `Contact the official ${BRAND.name} team about a Fan Card, Membership application or Partnership enquiry. Every application has a pre-written message you can copy or open directly in your email app.`,
  path: "/contact",
});

export default function ContactPage() {
  const ready = isEmailConfigured();
  const supportMailto = buildSupportMailto(`Support request – ${BRAND.name}`);

  return (
    <>
      <PageHeader
        title="One address, and a person reading it."
        lead="Applications and enquiries are handled by email so every one is reviewed by a human. Pick what you are writing about and the message is prepared for you."
        breadcrumb={[{ label: "Contact", href: "/contact" }]}
      >
        <dl className="mt-4 grid gap-px bg-ink-line sm:grid-cols-3">
          <div className="flex flex-col gap-2 bg-ink p-5">
            <dt className="voice-data text-2xs text-bone-dim">
              Official address
            </dt>
            <dd className="m-0">
              {ready ? (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="voice-data break-all text-base text-bone underline decoration-brass decoration-1 underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              ) : (
                <span className="text-base text-bone-dim">
                  Published before launch
                </span>
              )}
            </dd>
            {ready ? (
              <dd className="m-0">
                <CopyButton value={CONTACT_EMAIL} label="Copy address" />
              </dd>
            ) : null}
          </div>
          <div className="flex flex-col gap-2 bg-ink p-5">
            <dt className="voice-data text-2xs text-bone-dim">Support hours</dt>
            <dd className="m-0 text-base">{SUPPORT.hours}</dd>
            {SUPPORT.phone ? (
              <dd className="m-0 text-base">{SUPPORT.phone}</dd>
            ) : null}
          </div>
          <div className="flex flex-col gap-2 bg-ink p-5">
            <dt className="voice-data text-2xs text-bone-dim">
              First reply within
            </dt>
            <dd className="m-0 text-base">{SUPPORT.responseWindow}</dd>
            {supportMailto ? (
              <dd className="m-0">
                <a href={supportMailto} className="btn btn-outline btn-sm">
                  Need help?
                </a>
              </dd>
            ) : null}
          </div>
        </dl>
      </PageHeader>

      {/* One ready-made application per programme. */}
      {ALL_PROGRAMS.map((program, i) => (
        <section
          key={program.id}
          id={`apply-${program.id}`}
          className={
            i % 2 === 0
              ? "stock-paper grain scroll-mt-24 border-t border-paper-line"
              : "stock-paper grain scroll-mt-24 border-t border-graphite/25"
          }
        >
          <div className="shell band">
            <div className="flex flex-col gap-3">
              <h2 className="voice-display text-3xl">{program.name}</h2>
              <p className="max-w-[56ch] text-lg leading-relaxed text-graphite-dim">
                {program.summary}
              </p>
            </div>
            <div className="mt-12">
              <ApplicationInstructions
                programId={program.id}
                headingLevel="h3"
                className="max-w-[72rem]"
              />
            </div>
          </div>
        </section>
      ))}

      <TrustSection />
    </>
  );
}
