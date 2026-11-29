import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Credential } from "@/components/programs/Credential";
import { ApplyButton } from "@/components/apply/ApplyButton";
import { ApplicationInstructions } from "@/components/apply/ApplicationInstructions";
import { ApplicationFlow } from "@/components/sections/ApplicationFlow";
import {
  ALL_PROGRAMS,
  PARTNERSHIP_CATEGORIES,
  getProgram,
  type ProgramId,
} from "@/content/programs";
import { breadcrumbSchema } from "@/lib/seo";

/**
 * Shared template for the three programme pages. Each route file supplies its
 * own metadata and passes the programme id, so copy lives in
 * src/content/programs.ts and layout lives here.
 */
export function ProgramPage({ programId }: { programId: ProgramId }) {
  const program = getProgram(programId);
  const isPartnership = programId === "partnership";
  const others = ALL_PROGRAMS.filter((p) => p.id !== programId);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([{ name: program.name, path: `/${program.id}` }]),
          ),
        }}
      />

      <PageHeader
        title={program.name}
        lead={program.summary}
        breadcrumb={[{ label: program.name, href: `/${program.id}` }]}
      >
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ApplyButton programId={programId} variant="btn-primary" />
          <a href="#how-to-apply" className="btn btn-outline">
            See the application
          </a>
        </div>
      </PageHeader>

      {/* --- Intro + the credential ------------------------------------- */}
      <section className="stock-ink grain border-t border-ink-line">
        <div className="shell band-tight">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
            <div className="flex flex-col gap-7">
              <p className="prose-body text-lg leading-relaxed text-bone-dim">
                {program.intro}
              </p>
              <dl className="grid gap-px bg-ink-line sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 bg-ink p-5">
                  <dt className="voice-data text-2xs text-bone-dim">
                    {isPartnership ? "Investment" : "Price"}
                  </dt>
                  <dd className="voice-display tnum m-0 text-2xl">
                    {program.price}
                  </dd>
                  <dd className="m-0 text-sm text-bone-dim">
                    {program.priceNote}
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 bg-ink p-5">
                  <dt className="voice-data text-2xs text-bone-dim">
                    Who it is for
                  </dt>
                  <dd className="m-0 text-base leading-relaxed">
                    {program.audience}
                  </dd>
                </div>
              </dl>
            </div>

            {isPartnership ? (
              <aside className="flex flex-col gap-4 border-t border-ink-line pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <h2 className="voice-display text-xl">
                  What a partnership needs from you
                </h2>
                <ul className="flex flex-col gap-3">
                  {[
                    "A clear description of what you are proposing.",
                    "The territory and timeline you are working to.",
                    "An indication of budget or investment, if you have one.",
                    "Who the decision-maker is on your side.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-base text-bone-dim">
                      <span
                        aria-hidden="true"
                        className="mt-[0.72em] h-px w-3 shrink-0 bg-brass"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-sm leading-relaxed text-bone-dim">
                  A short, specific proposal is assessed faster than a long,
                  general one.
                </p>
              </aside>
            ) : (
              <div className="flex flex-col justify-center">
                <Credential
                  variant={programId === "membership" ? "membership" : "fan-card"}
                />
                <p className="voice-data mt-5 text-2xs text-bone-dim">
                  Issued digitally with a unique number in your name.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- Partnership categories, in full ---------------------------- */}
      {isPartnership ? (
        <section className="stock-paper grain border-t border-paper-line">
          <div className="shell band">
            <h2 className="voice-display max-w-[20ch] text-3xl md:text-4xl">
              Five ways partnerships are structured.
            </h2>
            <div className="mt-14 grid gap-px bg-graphite/15 lg:grid-cols-2">
              {PARTNERSHIP_CATEGORIES.map((cat) => (
                <article
                  key={cat.name}
                  className="flex flex-col gap-4 bg-paper p-7 lg:p-9"
                >
                  <div className="flex flex-col gap-1.5">
                    <h3 className="voice-display text-xl">{cat.name}</h3>
                    <p className="voice-data text-2xs text-graphite-dim">
                      {cat.for}
                    </p>
                  </div>
                  <p className="text-base leading-relaxed text-graphite-dim">
                    {cat.detail}
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {cat.examples.map((ex) => (
                      <li key={ex} className="tag">
                        {ex}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
              <div className="flex flex-col justify-center gap-4 bg-paper-sink/70 p-7 lg:p-9">
                <h3 className="voice-display text-xl">
                  Something that is not on this list?
                </h3>
                <p className="text-base leading-relaxed text-graphite-dim">
                  Describe it. Partnerships are scoped around what both sides
                  are trying to achieve, not around a fixed menu.
                </p>
                <ApplyButton
                  programId="partnership"
                  variant="btn-ink"
                  className="w-fit"
                />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* --- Full benefits --------------------------------------------- */}
      <section
        id="benefits"
        className="stock-paper grain border-t border-paper-line"
      >
        <div className="shell band">
          <div className="flex flex-col gap-5">
            <h2 className="voice-display max-w-[20ch] text-3xl md:text-4xl">
              {isPartnership
                ? "What a partnership can include"
                : `Everything included with ${program.name}`}
            </h2>
            <p className="max-w-[62ch] text-lg leading-relaxed text-graphite-dim">
              {isPartnership
                ? "Opportunities available to partners, scoped per agreement. Nothing here is a commitment to a specific campaign or result."
                : "All benefits apply to eligible events, shows, songs and programmes only. Each entry says what it depends on."}
            </p>
          </div>

          <dl className="mt-14 grid gap-px bg-graphite/15 md:grid-cols-2">
            {program.benefits.map((benefit, i) => (
              <div
                key={benefit.title}
                className="flex gap-5 bg-paper p-6 lg:p-7"
              >
                <span className="voice-data tnum mt-[0.35em] shrink-0 text-2xs text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1.5">
                  <dt className="voice-display text-base">{benefit.title}</dt>
                  <dd className="m-0 text-sm leading-relaxed text-graphite-dim">
                    {benefit.detail}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* --- Conditions ------------------------------------------------- */}
      <section className="stock-ink grain border-t border-ink-line">
        <div className="shell band-tight">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <div className="flex flex-col gap-4">
              <h2 className="voice-display text-2xl md:text-3xl">
                The conditions, in plain language
              </h2>
              <p className="text-base leading-relaxed text-bone-dim">
                These are the limits on what the programme can promise. They
                are here because they are the questions that matter most after
                you have paid.
              </p>
            </div>
            <ul className="divide-y divide-ink-line border-y border-ink-line">
              {program.conditions.map((condition) => (
                <li
                  key={condition}
                  className="py-4 text-base leading-relaxed text-bone-dim"
                >
                  {condition}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ApplicationFlow />

      {/* --- How to apply ---------------------------------------------- */}
      <section
        id="how-to-apply"
        className="stock-paper grain border-t border-paper-line scroll-mt-24"
      >
        <div className="shell band">
          <ApplicationInstructions programId={programId} className="max-w-[72rem]" />
        </div>
      </section>

      {/* --- The other options ----------------------------------------- */}
      <section className="stock-ink grain border-t border-ink-line">
        <div className="shell band-tight">
          <h2 className="voice-display text-2xl">The other two options</h2>
          <div className="mt-8 grid gap-px bg-ink-line md:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.id}
                href={`/${other.id}`}
                className="group flex flex-col gap-3 bg-ink p-7 transition-colors hover:bg-ink-raise"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="voice-display text-xl transition-colors group-hover:text-brass-light">
                    {other.name}
                  </h3>
                  <span className="voice-data tnum text-sm text-bone-dim">
                    {other.price}
                  </span>
                </div>
                <p className="max-w-[48ch] text-sm leading-relaxed text-bone-dim">
                  {other.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
