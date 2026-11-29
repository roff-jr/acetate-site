import Link from "next/link";
import { Credential } from "@/components/programs/Credential";
import { ApplyButton } from "@/components/apply/ApplyButton";
import { FAN_PROGRAMS, PROGRAMS, PARTNERSHIP_CATEGORIES } from "@/content/programs";

/**
 * The three options are not peers: Fan Card is the entry credential,
 * Membership is the tier above it, and Partnership is a different audience
 * entirely. So they are not three equal cards — the layout carries the
 * hierarchy, and Partnership sits below a rule in its own language.
 */
export function ProgramsOverview() {
  const [fanCard, membership] = FAN_PROGRAMS;
  const partnership = PROGRAMS.partnership;

  return (
    <section id="programmes" className="stock-paper grain">
      <div className="shell band">
        <div className="flex flex-col gap-5">
          <h2 className="voice-display max-w-[19ch] text-3xl md:text-4xl">
            Two ways to be in the community. One way to work with it.
          </h2>
          <p className="max-w-[58ch] text-lg leading-relaxed text-graphite-dim">
            The Fan Card makes you officially connected and eligible to apply
            for Membership. Membership is the tier above it. Partnership is a
            separate, commercial conversation.
          </p>
        </div>

        {/* --- The two fan tiers, at deliberately different weights --------- */}
        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[0.85fr_1fr] lg:gap-14">
          {/* Fan Card — entry */}
          <article className="flex flex-col gap-7 border-t-2 border-graphite pt-7">
            <header className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="voice-display text-2xl">{fanCard.name}</h3>
                <span className="voice-data text-xs text-graphite-dim">
                  Entry
                </span>
              </div>
              <p className="text-base leading-relaxed text-graphite-dim">
                {fanCard.summary}
              </p>
            </header>

            <div className="max-w-[20rem]">
              <Credential variant="fan-card" />
            </div>

            <ul className="flex flex-col gap-3">
              {fanCard.benefits.slice(0, 4).map((b) => (
                <li key={b.title} className="flex gap-3 text-base">
                  <Hairline />
                  <span>{b.title}</span>
                </li>
              ))}
              <li className="text-sm text-graphite-dim">
                + {fanCard.benefits.length - 4} more, listed in full on the
                Fan Card page.
              </li>
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
              <ApplyButton programId="fan-card" variant="btn-ink" label={fanCard.cta} />
              <Link href="/fan-card" className="btn btn-outline">
                See all benefits
              </Link>
            </div>
          </article>

          {/* Membership — the recommended tier, given more room and weight */}
          <article className="flex flex-col gap-7 border-t-2 border-oxblood pt-7">
            <header className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="voice-display text-3xl">{membership.name}</h3>
                <span className="tag tag-oxblood">Widest access</span>
              </div>
              <p className="text-lg leading-relaxed text-graphite-dim">
                {membership.summary}
              </p>
            </header>

            <div className="max-w-[26rem]">
              <Credential variant="membership" />
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {membership.benefits.slice(0, 6).map((b) => (
                <li key={b.title} className="flex gap-3 text-base">
                  <Hairline />
                  <span>{b.title}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-graphite-dim">
              + {membership.benefits.length - 6} more, listed in full on the
              Membership page. Complimentary tickets are subject to event
              availability and allocation.
            </p>

            <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
              <ApplyButton programId="membership" variant="btn-primary" label={membership.cta} />
              <Link href="/membership" className="btn btn-outline">
                See all benefits
              </Link>
            </div>
          </article>
        </div>

        {/* --- Partnership: a business band, not a fan card ----------------- */}
        <div className="mt-20 border-t border-paper-line pt-12 lg:mt-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <h3 className="voice-display text-3xl">{partnership.name}</h3>
                <span className="tag">Commercial</span>
              </div>
              <p className="text-lg leading-relaxed text-graphite-dim">
                {partnership.summary}
              </p>
              <p className="max-w-[46ch] text-base text-graphite-dim">
                {partnership.audience} Every partnership is scoped
                individually and subject to written agreement.
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <ApplyButton
                  programId="partnership"
                  variant="btn-ink"
                  label={partnership.cta}
                />
                <Link href="/partnership" className="btn btn-outline">
                  Partnership details
                </Link>
              </div>
            </div>

            {/* Categories as a definition list — a rate-card register, not cards. */}
            <dl className="divide-y divide-paper-line-soft border-t border-paper-line-soft">
              {PARTNERSHIP_CATEGORIES.map((cat) => (
                <div
                  key={cat.name}
                  className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[13rem_1fr]"
                >
                  <dt className="voice-display text-lg">{cat.name}</dt>
                  <dd className="m-0 text-sm leading-relaxed text-graphite-dim">
                    {cat.for}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A hairline tick. Reads as a list marker without becoming a checkmark icon. */
function Hairline() {
  return (
    <span
      aria-hidden="true"
      className="mt-[0.72em] h-px w-3 shrink-0 bg-brass"
    />
  );
}
