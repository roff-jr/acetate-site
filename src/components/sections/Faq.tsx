import Link from "next/link";
import { FAQ_GROUPS } from "@/content/faq";

/**
 * Built on <details>/<summary>, so it expands with the keyboard, works with
 * JavaScript off, and is findable by the browser's in-page search.
 */
export function Faq({ limitGroups }: { limitGroups?: number }) {
  const groups = limitGroups ? FAQ_GROUPS.slice(0, limitGroups) : FAQ_GROUPS;

  return (
    <section id="faq" className="stock-paper grain border-t border-paper-line">
      <div className="shell band">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <h2 className="voice-display max-w-[14ch] text-3xl md:text-4xl">
              Questions people actually ask.
            </h2>
            <p className="text-base leading-relaxed text-graphite-dim">
              If something is not covered here, send it to the official address
              and a person will answer it.
            </p>
            <Link href="/contact" className="btn btn-outline w-fit">
              Ask a question
            </Link>
          </div>

          <div className="flex flex-col gap-12">
            {groups.map((group) => (
              <div key={group.group} className="flex flex-col gap-1">
                <h3 className="voice-data mb-3 text-xs text-oxblood">
                  {group.group}
                </h3>
                <div className="border-t border-paper-line">
                  {group.items.map((item) => (
                    <details key={item.q} className="faq-item group">
                      <summary>
                        <span className="voice-display pr-6 text-lg">
                          {item.q}
                        </span>
                        <PlusMinus />
                      </summary>
                      <div className="faq-answer">
                        <p className="max-w-[64ch] text-base leading-relaxed text-graphite-dim">
                          {item.a}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlusMinus() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="faq-icon mt-1 h-4 w-4 shrink-0 text-oxblood"
      aria-hidden="true"
    >
      <path d="M1 8h14" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M8 1v14"
        stroke="currentColor"
        strokeWidth="1.3"
        className="faq-icon-bar"
      />
    </svg>
  );
}
