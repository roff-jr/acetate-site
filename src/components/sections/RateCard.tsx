import Link from "next/link";
import { ApplyButton } from "@/components/apply/ApplyButton";
import { ALL_PROGRAMS } from "@/content/programs";
import { PAYMENT_NOTICE } from "@/content/trust";
import { cx } from "@/lib/utils";

/**
 * One bordered rate card divided into three columns sharing a baseline grid,
 * rather than three floating cards. The asymmetry is honest: Partnership is
 * quoted, not priced.
 *
 * PRICES live in src/content/programs.ts → each programme's `price` field.
 */
export function RateCard() {
  return (
    <section id="pricing" className="stock-paper grain border-t border-paper-line">
      <div className="shell band">
        <div className="flex flex-col gap-5">
          <h2 className="voice-display max-w-[17ch] text-3xl md:text-4xl">
            What each programme costs.
          </h2>
          <p className="max-w-[62ch] text-lg leading-relaxed text-graphite-dim">
            Fan Card and Membership are priced. Partnership is scoped and
            quoted per proposal. {PAYMENT_NOTICE}
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-[var(--radius-card)] border border-graphite/25 md:mt-16">
          <div className="grid divide-y divide-graphite/20 md:grid-cols-3 md:divide-x md:divide-y-0">
            {ALL_PROGRAMS.map((program) => {
              const featured = Boolean(program.recommended);
              return (
                <article
                  key={program.id}
                  className={cx(
                    "flex flex-col gap-6 p-7 lg:p-9",
                    featured ? "bg-paper-raise" : "bg-paper",
                  )}
                >
                  {/* Tier head */}
                  <div className="flex flex-col gap-3">
                    <div className="flex min-h-7 items-center justify-between gap-3">
                      <h3 className="voice-display text-xl">{program.name}</h3>
                      {featured ? (
                        <span className="tag tag-oxblood">Recommended</span>
                      ) : null}
                    </div>
                    <p className="text-sm leading-relaxed text-graphite-dim">
                      {program.audience}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex flex-col gap-2 border-t border-paper-line pt-6">
                    <p
                      className={cx(
                        "voice-display tnum leading-none",
                        // Long, quoted prices ("[CONTACT US]") step down a
                        // size so they never break across a column.
                        program.price.length > 9 ? "text-2xl" : "text-4xl",
                        featured && "text-oxblood",
                      )}
                    >
                      {program.price}
                    </p>
                    <p className="text-sm text-graphite-dim">
                      {program.priceNote}
                    </p>
                  </div>

                  {/* Four inclusions — same count in every column, by design */}
                  <ul className="flex flex-col gap-3 border-t border-paper-line pt-6">
                    {program.benefits.slice(0, 4).map((b) => (
                      <li key={b.title} className="flex gap-3 text-sm">
                        <span
                          aria-hidden="true"
                          className="mt-[0.65em] h-px w-3 shrink-0 bg-brass"
                        />
                        <span>{b.title}</span>
                      </li>
                    ))}
                  </ul>

                  {featured && program.recommendedReason ? (
                    <p className="text-sm leading-relaxed text-graphite">
                      <strong className="font-semibold">Why this one:</strong>{" "}
                      {program.recommendedReason}
                    </p>
                  ) : null}

                  {/* Actions */}
                  <div className="mt-auto flex flex-col gap-3 pt-2">
                    <ApplyButton
                      programId={program.id}
                      variant={featured ? "btn-primary" : "btn-ink"}
                      label={program.cta}
                      className="btn-block"
                    />
                    <Link
                      href={`/${program.id}`}
                      className="btn btn-outline btn-sm btn-block"
                    >
                      Full details and terms
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <p className="mt-6 max-w-[80ch] text-sm leading-relaxed text-graphite-dim">
          Prices are confirmed in writing before any payment is taken. Benefits
          apply to eligible events, shows, songs and programmes only and are
          subject to availability. Terms and conditions apply — see each
          programme page for the full conditions.
        </p>
      </div>
    </section>
  );
}
