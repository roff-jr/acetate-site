import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { INITIATIVES, COMMUNITY_DISCLAIMER } from "@/content/community";

export function CommunitySection({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section id="community" className="stock-ink grain border-t border-ink-line">
      <div className="shell band">
        <div className="flex flex-col gap-5">
          <h2 className="voice-display max-w-[21ch] text-3xl md:text-4xl">
            Community and charity work the programme takes part in.
          </h2>
          {showIntro ? (
            <p className="max-w-[62ch] text-lg leading-relaxed text-bone-dim">
              Selected members receive free access to donation and charity
              initiatives as part of their membership. Each initiative is
              confirmed, named and published at the start of its cycle.
            </p>
          ) : null}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <ul className="divide-y divide-ink-line border-y border-ink-line">
            {INITIATIVES.map((initiative) => (
              <li
                key={initiative.id}
                className="grid gap-x-8 gap-y-3 py-7 md:grid-cols-[11rem_1fr]"
              >
                <div className="flex flex-col gap-2">
                  <span className="voice-data text-2xs text-brass">
                    {initiative.kind}
                  </span>
                  <h3 className="voice-display text-lg">{initiative.name}</h3>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-base leading-relaxed text-bone-dim">
                    {initiative.detail}
                  </p>
                  <p className="voice-data text-2xs text-bone-dim">
                    {initiative.access}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-6">
            {/* IMAGE SLOT — community / charity photography. */}
            <MediaFrame
              src="/images/community/record-crates.webp"
              alt="Crates of records stacked on trestle tables in a community hall"
              label="Community image"
              ratio="4/5"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <p className="text-sm leading-relaxed text-bone-dim">
              {COMMUNITY_DISCLAIMER}
            </p>
            <Link href="/community" className="btn btn-outline w-fit">
              Community details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
