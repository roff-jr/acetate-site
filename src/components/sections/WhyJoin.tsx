import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ABOUT } from "@/content/about";

export function WhyJoin() {
  return (
    <section className="stock-ink grain border-t border-ink-line">
      <div className="shell band">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          {/* IMAGE SLOT — artist portrait. See docs for where to put the file. */}
          <MediaFrame
            src="/images/about/stage.webp"
            alt="A performer alone on a darkened stage, lit from behind by a single warm spotlight"
            label="Artist portrait"
            ratio="4/5"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />

          <div className="flex flex-col gap-8">
            <h2 className="voice-display max-w-[20ch] text-3xl md:text-4xl">
              {ABOUT.heading}
            </h2>
            <p className="prose-lead max-w-[38ch] text-bone-dim">{ABOUT.lead}</p>

            <dl className="grid gap-px bg-ink-line sm:grid-cols-2">
              {ABOUT.pillars.map((pillar) => (
                <div key={pillar.title} className="flex flex-col gap-2 bg-ink p-6">
                  <dt className="voice-display text-lg text-brass-light">
                    {pillar.title}
                  </dt>
                  <dd className="m-0 text-sm leading-relaxed text-bone-dim">
                    {pillar.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-outline">
                Read the full story
              </Link>
              <Link href="/community" className="btn btn-outline">
                Community work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
