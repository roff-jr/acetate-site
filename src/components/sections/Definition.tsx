import { DEFINITION } from "@/content/about";
import { cx } from "@/lib/utils";

/**
 * The brand name, defined. Set as a dictionary entry because the name is a
 * real word with a specific meaning, and that meaning is the proposition —
 * a visitor who reads this understands the whole community in six seconds.
 */
export function Definition({
  className,
  /** The About page leads with this, so it carries the <h1>'s supporting role. */
  as: Tag = "h2",
}: {
  className?: string;
  as?: "h2" | "p";
}) {
  return (
    <section
      aria-label={`Definition of ${DEFINITION.word}`}
      className={cx("stock-paper grain", className)}
    >
      <div className="shell pt-12 pb-0 md:pt-16">
        <div className="grid gap-8 border-t border-graphite/30 pt-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div className="flex flex-col gap-2">
            <Tag className="voice-display text-4xl lowercase">
              {DEFINITION.word}
            </Tag>
            <p className="voice-data text-sm text-graphite-dim">
              <span className="tnum">{DEFINITION.pronunciation}</span>
              <span className="mx-2 text-brass" aria-hidden="true">
                ·
              </span>
              <i className="not-italic">{DEFINITION.partOfSpeech}</i>
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <p className="max-w-[46ch] text-xl leading-[1.5] tracking-[-0.013em]">
              {DEFINITION.sense}
            </p>
            <p className="max-w-[60ch] text-sm leading-relaxed text-graphite-dim">
              {DEFINITION.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
