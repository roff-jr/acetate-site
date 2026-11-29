/**
 * TESTIMONIALS
 * Placeholder quotes. Replace with real, attributable quotes and written
 * permission from each person before launch. Do not publish invented quotes.
 */
export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  /** Role or tier, e.g. "Member since [YEAR]" or "Festival Director, [COMPANY]". */
  role: string;
  location: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-01",
    quote:
      "I had been to shows for years without ever feeling connected to anything beyond the night itself. Hearing a track before it was finished, and being asked what I thought of it, changed what being a fan meant to me.",
    name: "[FULL NAME]",
    role: "Member since [YEAR]",
    location: "[CITY, COUNTRY]",
  },
  {
    id: "t-02",
    quote:
      "The card paid for itself at the first show. But what kept me in the community was the information — knowing about dates before they went public meant I actually got to go.",
    name: "[FULL NAME]",
    role: "Fan Card holder since [YEAR]",
    location: "[CITY, COUNTRY]",
  },
  {
    id: "t-03",
    quote:
      "We came in as an event partner for one date and ended up working across a full run. The team is clear about what they can commit to, which is rarer than it should be.",
    name: "[FULL NAME]",
    role: "[ROLE], [COMPANY]",
    location: "[CITY, COUNTRY]",
  },
];

export const TESTIMONIAL_NOTE =
  "Quotes are published with the permission of each community member. Experiences differ — benefits depend on the events, releases and programmes you are eligible for.";
