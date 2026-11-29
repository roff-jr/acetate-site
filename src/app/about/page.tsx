import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Definition } from "@/components/sections/Definition";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";
import { ABOUT } from "@/content/about";
import { ALL_PROGRAMS } from "@/content/programs";
import { BRAND } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the community",
  description: `An acetate is the one-off disc cut before a record is pressed, heard by the few people whose response can still change it. That is what the ${BRAND.name} community is built on — who it is for, why it exists, and what members can expect.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={ABOUT.heading}
        lead={ABOUT.lead}
        breadcrumb={[{ label: "About", href: "/about" }]}
      />

      <Definition as="p" />

      <section className="stock-paper grain">
        <div className="shell band">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <div className="prose-body flex flex-col gap-6">
              {ABOUT.body.map((para) => (
                <p key={para.slice(0, 32)} className="text-lg leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="mt-4 border-l-2 border-oxblood pl-6">
                <h2 className="voice-display text-xl">
                  Why the programme is paid
                </h2>
                <p className="mt-3 text-base leading-relaxed text-graphite-dim">
                  {ABOUT.whyPaid}
                </p>
              </div>
            </div>

            {/* IMAGE SLOT — artist or community photography. */}
            <MediaFrame
              src="/images/about/listening-room.webp"
              alt="Rows of empty folding chairs set out facing a lamp and a record player"
              label="Community photograph"
              ratio="4/5"
              sizes="(max-width: 1024px) 100vw, 34vw"
            />
          </div>
        </div>
      </section>

      <section className="stock-ink grain border-t border-ink-line">
        <div className="shell band">
          <h2 className="voice-display max-w-[20ch] text-3xl md:text-4xl">
            What the community connects.
          </h2>
          <dl className="mt-14 grid gap-px bg-ink-line md:grid-cols-2 lg:grid-cols-4">
            {ABOUT.pillars.map((pillar) => (
              <div key={pillar.title} className="flex flex-col gap-3 bg-ink p-7">
                <dt className="voice-display text-xl text-brass-light">
                  {pillar.title}
                </dt>
                <dd className="m-0 text-base leading-relaxed text-bone-dim">
                  {pillar.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 border-t border-ink-line pt-12">
            <h2 className="voice-display text-2xl">Three ways to take part</h2>
            <div className="mt-8 grid gap-px bg-ink-line md:grid-cols-3">
              {ALL_PROGRAMS.map((program) => (
                <Link
                  key={program.id}
                  href={`/${program.id}`}
                  className="group flex flex-col gap-3 bg-ink p-7 transition-colors hover:bg-ink-raise"
                >
                  <h3 className="voice-display text-xl transition-colors group-hover:text-brass-light">
                    {program.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-bone-dim">
                    {program.audience}
                  </p>
                  <span className="voice-data tnum mt-auto pt-3 text-sm">
                    {program.price}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <FinalCta />
    </>
  );
}
