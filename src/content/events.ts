/**
 * EVENTS — upcoming shows
 * Replace the placeholder rows with real dates. `image` points at a file in
 * /public/images/events/. Leave it undefined to render the art-directed
 * placeholder frame instead of a broken image.
 */
export type EventAccess = "fan-card" | "membership" | "general";

export type ShowEvent = {
  id: string;
  /** ISO date — drives both the displayed date and the <time> element. */
  date: string;
  /** Shown when the exact date is not confirmed, e.g. "Spring 2027". */
  dateLabel?: string;
  name: string;
  city: string;
  country: string;
  venue: string;
  /** "on-sale" | "announced" | "sold-out" | "members-only" */
  status: "on-sale" | "announced" | "sold-out" | "members-only";
  ticketNote: string;
  /** Which programmes have access benefits at this specific show. */
  access: EventAccess[];
  /** e.g. "/images/events/london.jpg" */
  image?: string;
  alt?: string;
};

export const EVENTS: ShowEvent[] = [
  {
    id: "ev-01",
    date: "2027-03-14",
    name: "[TOUR NAME] — Opening Night",
    city: "[CITY]",
    country: "[COUNTRY]",
    venue: "[VENUE NAME]",
    status: "on-sale",
    ticketNote: "General sale open. Cardholder discount applies at checkout.",
    access: ["fan-card", "membership"],
    image: "/images/events/theatre.webp",
    alt: "The empty stalls of an old theatre, lit low, an hour before doors open",
  },
  {
    id: "ev-02",
    date: "2027-03-22",
    name: "[TOUR NAME]",
    city: "[CITY]",
    country: "[COUNTRY]",
    venue: "[VENUE NAME]",
    status: "on-sale",
    ticketNote: "Limited cardholder allocation remaining.",
    access: ["fan-card", "membership"],
    image: "/images/events/crowd.webp",
    alt: "A packed standing crowd lit by warm stage light, seen from the stage",
  },
  {
    id: "ev-03",
    date: "2027-04-05",
    name: "Members' Listening Session",
    city: "[CITY]",
    country: "[COUNTRY]",
    venue: "[STUDIO / PRIVATE VENUE]",
    status: "members-only",
    ticketNote: "Members only. Allocation confirmed by email.",
    access: ["membership"],
    image: "/images/events/control-room.webp",
    alt: "A studio control room at night, listeners silhouetted behind the mixing desk",
  },
  {
    id: "ev-04",
    date: "2027-04-19",
    name: "[FESTIVAL NAME]",
    city: "[CITY]",
    country: "[COUNTRY]",
    venue: "[FESTIVAL SITE]",
    status: "announced",
    ticketNote: "On-sale time announced to cardholders first.",
    access: ["fan-card", "membership", "general"],
    image: "/images/events/festival.webp",
    alt: "A festival field at dusk, the lit stage glowing across the crowd",
  },
  {
    id: "ev-05",
    date: "2027-05-02",
    name: "[TOUR NAME] — Final Night",
    city: "[CITY]",
    country: "[COUNTRY]",
    venue: "[VENUE NAME]",
    status: "sold-out",
    ticketNote: "Sold out. Returns released to members first.",
    access: ["membership"],
    image: "/images/events/final-night.webp",
    alt: "An empty stage after a show, confetti scattered across the floor",
  },
];

export const EVENT_STATUS_LABEL: Record<ShowEvent["status"], string> = {
  "on-sale": "On sale",
  announced: "Announced",
  "sold-out": "Sold out",
  "members-only": "Members only",
};
