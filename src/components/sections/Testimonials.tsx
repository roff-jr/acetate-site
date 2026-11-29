import { TESTIMONIALS, TESTIMONIAL_NOTE } from "@/content/testimonials";

/**
 * One quote carries the section; the other two support it. Equal-weight
 * quote cards flatten the only thing that matters here — which story is
 * worth reading first.
 */
export function Testimonials() {
  const [lead, ...rest] = TESTIMONIALS;

  return (
    <section className="stock-paper grain border-t border-paper-line">
      <div className="shell band">
        <figure className="flex flex-col gap-8 lg:max-w-[64ch]">
          <blockquote className="voice-display text-2xl leading-[1.22] md:text-3xl md:leading-[1.18]">
            <p>&ldquo;{lead.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="flex flex-col gap-1 border-t border-graphite/30 pt-5">
            <span className="voice-display text-lg">{lead.name}</span>
            <span className="voice-data text-xs text-graphite-dim">
              {lead.role} — {lead.location}
            </span>
          </figcaption>
        </figure>

        <div className="mt-16 grid gap-10 border-t border-paper-line pt-12 md:grid-cols-2 md:gap-14">
          {rest.map((item) => (
            <figure key={item.id} className="flex flex-col gap-5">
              <blockquote className="text-lg leading-relaxed text-graphite">
                <p>&ldquo;{item.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="flex flex-col gap-1 border-t border-paper-line pt-4">
                <span className="voice-display text-base">{item.name}</span>
                <span className="voice-data text-2xs text-graphite-dim">
                  {item.role} — {item.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 max-w-[76ch] text-sm leading-relaxed text-graphite-dim">
          {TESTIMONIAL_NOTE}
        </p>
      </div>
    </section>
  );
}
