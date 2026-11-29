import Link from "next/link";
import { ALL_PROGRAMS } from "@/content/programs";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="stock-ink grain">
      <div className="shell band flex flex-col gap-8">
        <p className="voice-data text-xs text-brass">Error 404</p>
        <h1 className="voice-display voice-display-tight max-w-[26ch] text-4xl md:text-5xl">
          That page is not here.
        </h1>
        <p className="prose-lead text-bone-dim">
          The link may be out of date. Everything the community programme
          offers is one of these three.
        </p>
        <div className="mt-2 grid gap-px bg-ink-line md:grid-cols-3">
          {ALL_PROGRAMS.map((program) => (
            <Link
              key={program.id}
              href={`/${program.id}`}
              className="group flex flex-col gap-2 bg-ink p-6 transition-colors hover:bg-ink-raise"
            >
              <span className="voice-display text-xl transition-colors group-hover:text-brass-light">
                {program.name}
              </span>
              <span className="text-sm leading-relaxed text-bone-dim">
                {program.audience}
              </span>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-bone">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact the team
          </Link>
        </div>
      </div>
    </section>
  );
}
