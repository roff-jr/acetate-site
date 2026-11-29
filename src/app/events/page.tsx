import { PageHeader } from "@/components/layout/PageHeader";
import { EventsSection } from "@/components/sections/EventsSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { EVENTS } from "@/content/events";
import { BRAND } from "@/config/site";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { splitDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Events & shows",
  description: `Upcoming ${BRAND.name} shows and events, with the Fan Card discount and Membership ticket benefits that apply to each date. Cardholders and members are notified before public announcements.`,
  path: "/events",
});

/** Event structured data helps dates surface in search results. */
function eventsSchema() {
  return EVENTS.map((event) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${event.name} — ${event.city}`,
    startDate: event.date,
    eventStatus:
      event.status === "sold-out"
        ? "https://schema.org/EventScheduled"
        : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.city,
        addressCountry: event.country,
      },
    },
    performer: { "@type": "MusicGroup", name: BRAND.name },
    organizer: { "@type": "Organization", name: BRAND.name, url: SITE_URL },
    description: event.ticketNote,
  }));
}

export default function EventsPage() {
  const next = EVENTS[0];
  const date = splitDate(next.date);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsSchema()) }}
      />
      <PageHeader
        title="Where the community is next."
        lead="Every date lists exactly which benefits apply to it. Cardholder discounts and member tickets are not the same at every show, and this page says which is which."
        breadcrumb={[{ label: "Events", href: "/events" }]}
      >
        <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink-line pt-6">
          <div>
            <dt className="voice-data text-2xs text-bone-dim">Next date</dt>
            <dd className="voice-display tnum m-0 mt-1 text-xl">
              {date.day} {date.month} {date.year}
            </dd>
          </div>
          <div>
            <dt className="voice-data text-2xs text-bone-dim">Dates announced</dt>
            <dd className="voice-display tnum m-0 mt-1 text-xl">
              {String(EVENTS.length).padStart(2, "0")}
            </dd>
          </div>
          <div>
            <dt className="voice-data text-2xs text-bone-dim">
              With cardholder benefits
            </dt>
            <dd className="voice-display tnum m-0 mt-1 text-xl">
              {String(
                EVENTS.filter((e) => e.access.includes("fan-card")).length,
              ).padStart(2, "0")}
            </dd>
          </div>
        </dl>
      </PageHeader>

      <EventsSection heading="All announced dates" showIntro={false} />
      <FinalCta />
    </>
  );
}
