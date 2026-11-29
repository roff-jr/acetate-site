import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { EVENTS, EVENT_STATUS_LABEL, type ShowEvent } from "@/content/events";
import { splitDate } from "@/lib/utils";
import { cx } from "@/lib/utils";

/**
 * Tour dates read as a routing sheet, not a grid of cards — a date block, the
 * city, the venue, then exactly which programmes have access at that show.
 */
export function EventsSection({
  limit,
  heading = "Upcoming shows",
  showIntro = true,
}: {
  limit?: number;
  heading?: string;
  showIntro?: boolean;
}) {
  const events = limit ? EVENTS.slice(0, limit) : EVENTS;

  return (
    <section id="events" className="stock-ink grain border-t border-ink-line">
      <div className="shell band">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <h2 className="voice-display max-w-[16ch] text-3xl md:text-4xl">{heading}</h2>
            {showIntro ? (
              <p className="max-w-[58ch] text-lg leading-relaxed text-bone-dim">
                Cardholders and members are told about dates before they are
                announced publicly. Each show states which benefits apply to
                it — they are not the same everywhere.
              </p>
            ) : null}
          </div>
          {limit ? (
            <Link href="/events" className="btn btn-outline shrink-0">
              All dates
            </Link>
          ) : null}
        </div>

        <ul className="mt-12 border-t border-ink-line md:mt-14">
          {events.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </ul>

        <p className="mt-8 max-w-[76ch] text-sm leading-relaxed text-bone-dim">
          Dates, venues and benefits are subject to change and to the terms of
          each venue and promoter. Ticket discounts and complimentary tickets
          apply to eligible, participating shows only and are subject to
          availability and allocation.
        </p>
      </div>
    </section>
  );
}

function EventRow({ event }: { event: ShowEvent }) {
  const date = splitDate(event.date);
  const soldOut = event.status === "sold-out";

  return (
    <li className="border-b border-ink-line">
      <div className="grid gap-5 py-7 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.1fr)_auto] md:items-center md:gap-8 md:py-8">
        {/* Date block */}
        <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-0">
          <time
            dateTime={event.date}
            className="voice-display tnum text-3xl leading-none md:text-4xl"
          >
            {date.day}
          </time>
          <span className="voice-data text-xs text-bone-dim md:mt-2">
            {date.month} {date.year}
          </span>
        </div>

        {/* Place */}
        <div className="flex min-w-0 flex-col gap-1">
          <h3
            className={cx(
              "voice-display text-xl",
              soldOut && "text-bone-dim",
            )}
          >
            {event.city}, {event.country}
          </h3>
          <p className="text-sm text-bone-dim">{event.venue}</p>
          <p className="voice-data mt-1 text-2xs text-bone-dim">
            {event.name}
          </p>
        </div>

        {/* Access */}
        <div className="flex flex-col gap-2.5">
          <ul className="flex flex-wrap gap-2">
            <li>
              <span
                className={cx(
                  "tag",
                  event.status === "on-sale" && "tag-brass",
                  event.status === "members-only" && "tag-oxblood",
                  soldOut && "opacity-60",
                )}
              >
                {EVENT_STATUS_LABEL[event.status]}
              </span>
            </li>
            {event.access.includes("fan-card") ? (
              <li><span className="tag">Cardholder discount</span></li>
            ) : null}
            {event.access.includes("membership") ? (
              <li><span className="tag">Member tickets</span></li>
            ) : null}
          </ul>
          <p className="max-w-[40ch] text-sm leading-relaxed text-bone-dim">
            {event.ticketNote}
          </p>
        </div>

        {/* IMAGE SLOT — event photography, one per row. */}
        <div className="w-full md:w-40">
          <MediaFrame
            src={event.image}
            alt={event.alt ?? `${event.name} in ${event.city}`}
            label="Event image"
            ratio="3/2"
            sizes="(max-width: 768px) 100vw, 160px"
          />
        </div>
      </div>
    </li>
  );
}
