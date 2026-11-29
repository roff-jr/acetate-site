import { PageHeader } from "@/components/layout/PageHeader";
import {
  BRAND,
  CONTACT_EMAIL,
  isEmailConfigured,
} from "@/config/site";

export type LegalBlock =
  | { heading: string; paragraphs: string[]; list?: string[] };

/**
 * Shared shell for the four policy pages.
 *
 * IMPORTANT: these are drafting scaffolds written to be reviewed and completed
 * by a qualified lawyer in the operating jurisdiction before launch. Every
 * placeholder in [BRACKETS] is a decision the business has to make.
 */
export function LegalPage({
  title,
  lead,
  updated,
  blocks,
  slug,
}: {
  title: string;
  lead: string;
  updated: string;
  blocks: LegalBlock[];
  slug: string;
}) {
  const ready = isEmailConfigured();

  return (
    <>
      <PageHeader
        title={title}
        lead={lead}
        breadcrumb={[{ label: title, href: `/legal/${slug}` }]}
      >
        <p className="voice-data text-2xs text-bone-dim">
          Last updated: {updated}
        </p>
      </PageHeader>

      <section className="stock-paper grain border-t border-paper-line">
        <div className="shell band">
          <p className="mb-12 max-w-[72ch] border-l-2 border-caution bg-paper-sink/60 px-5 py-4 text-sm leading-relaxed">
            <strong className="font-semibold">Draft for legal review.</strong>{" "}
            This document is a structural draft. It must be reviewed and
            completed by a qualified lawyer in the jurisdiction{" "}
            {BRAND.legalEntity} operates in before the programme accepts
            payment. Every value in [brackets] needs a decision.
          </p>

          <div className="flex max-w-[76ch] flex-col gap-10">
            {blocks.map((block, i) => (
              <section key={block.heading} className="flex flex-col gap-4">
                <h2 className="voice-display flex gap-4 text-xl">
                  <span className="voice-data tnum mt-[0.3em] text-2xs text-graphite-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {block.heading}
                </h2>
                <div className="flex flex-col gap-3 pl-0 sm:pl-10">
                  {block.paragraphs.map((p) => (
                    <p key={p.slice(0, 28)} className="text-base leading-relaxed text-graphite-dim">
                      {p}
                    </p>
                  ))}
                  {block.list?.length ? (
                    <ul className="mt-1 flex flex-col gap-2">
                      {block.list.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-base leading-relaxed text-graphite-dim"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.72em] h-px w-3 shrink-0 bg-brass"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 max-w-[76ch] border-t border-paper-line pt-8">
            <h2 className="voice-display text-lg">Contact</h2>
            <p className="mt-3 text-base leading-relaxed text-graphite-dim">
              Questions about this document go to{" "}
              {ready ? (
                <a href={`mailto:${CONTACT_EMAIL}`} className="link-rule">
                  {CONTACT_EMAIL}
                </a>
              ) : (
                "the official address published on this site"
              )}
              . {BRAND.legalEntity}, {BRAND.registeredAddress}. Registration{" "}
              {BRAND.registrationNumber}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
