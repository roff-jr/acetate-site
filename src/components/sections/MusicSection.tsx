import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RELEASES, UPCOMING, EARLY_ACCESS, type Release } from "@/content/music";
import { PROGRAMS } from "@/content/programs";

export function MusicSection({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section id="music" className="stock-paper grain border-t border-paper-line">
      <div className="shell band">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <h2 className="voice-display max-w-[20ch] text-3xl md:text-4xl">
              The music, and the part of it the public has not heard.
            </h2>
            {showIntro ? (
              <p className="max-w-[60ch] text-lg leading-relaxed text-graphite-dim">
                Released work is open to everyone. Selected unreleased material
                is shared privately with eligible cardholders and members, at
                the artist&apos;s discretion.
              </p>
            ) : null}
          </div>
        </div>

        {/* Released */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {RELEASES.map((release) => (
            <article key={release.id} className="flex flex-col gap-4">
              {/* IMAGE SLOT — release artwork, square. */}
              <MediaFrame
                src={release.artwork}
                alt={release.alt ?? `Artwork for ${release.title}`}
                label="Release artwork"
                ratio="1/1"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="voice-display text-xl">{release.title}</h3>
                  <span className="voice-data shrink-0 text-2xs text-graphite-dim">
                    {release.year}
                  </span>
                </div>
                <p className="voice-data text-xs text-graphite-dim">
                  {release.type}
                  {release.trackCount ? ` · ${release.trackCount}` : ""}
                </p>
                <p className="text-sm leading-relaxed text-graphite-dim">
                  {release.note}
                </p>
                {release.href ? (
                  <a
                    href={release.href}
                    className="link-rule mt-1 w-fit text-sm"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Listen
                  </a>
                ) : (
                  <span className="voice-data mt-1 text-2xs text-graphite-dim">
                    Streaming link to be added
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Upcoming + early access, side by side */}
        <div className="mt-20 grid gap-12 border-t border-paper-line pt-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <h3 className="voice-display text-2xl">Coming next</h3>
            <ul className="divide-y divide-paper-line-soft border-y border-paper-line-soft">
              {UPCOMING.map((release) => (
                <li key={release.id} className="flex flex-col gap-1.5 py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="voice-display text-lg">{release.title}</h4>
                    <span className="voice-data shrink-0 text-2xs text-graphite-dim">
                      {release.type} · {release.year}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-graphite-dim">
                    {release.note}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-sm text-graphite-dim">
              Release dates are confirmed to cardholders and members before any
              public announcement, where the schedule allows.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <h3 className="voice-display text-2xl">Early access</h3>
              <span className="tag tag-brass">Programme access only</span>
            </div>
            <ul className="divide-y divide-paper-line-soft border-y border-paper-line-soft">
              {EARLY_ACCESS.map((item) => (
                <EarlyAccessRow key={item.id} item={item} />
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-graphite-dim">
              Access to unreleased material is restricted to eligible Fan Card
              holders and members where applicable, is offered at the
              artist&apos;s discretion, and may be limited by release schedules
              or licensing. Members are asked to keep this material private.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/fan-card" className="btn btn-ink btn-sm">
                Get your Fan Card
              </Link>
              <Link href="/membership" className="btn btn-outline btn-sm">
                Join membership
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EarlyAccessRow({ item }: { item: Release }) {
  const required = item.requires ? PROGRAMS[item.requires] : null;
  return (
    <li className="flex flex-col gap-2 py-5">
      <div className="flex items-start justify-between gap-4">
        <h4 className="voice-display flex items-center gap-2.5 text-lg text-graphite-dim">
          <LockMark />
          {item.title}
        </h4>
        {required ? (
          <span className="tag shrink-0">{required.name}</span>
        ) : null}
      </div>
      <p className="pl-6 text-sm leading-relaxed text-graphite-dim">{item.note}</p>
    </li>
  );
}

function LockMark() {
  return (
    <svg viewBox="0 0 14 16" className="h-4 w-3.5 shrink-0" aria-hidden="true">
      <path
        d="M3.4 6.5V4.6a3.6 3.6 0 1 1 7.2 0v1.9M1.6 6.5h10.8v8H1.6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
