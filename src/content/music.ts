/**
 * MUSIC — releases and early-access material
 * `artwork` points at /public/images/music/*. Leave undefined for the
 * placeholder frame. `href` can be a streaming link or "" to disable.
 */
export type Release = {
  id: string;
  title: string;
  type: "Album" | "EP" | "Single" | "Live";
  year: string;
  trackCount?: string;
  /** "released" items link out; "upcoming" show a date; "early" are gated. */
  state: "released" | "upcoming" | "early";
  /** Which programme unlocks this, for "early" items only. */
  requires?: "fan-card" | "membership";
  note: string;
  href?: string;
  artwork?: string;
  alt?: string;
};

export const RELEASES: Release[] = [
  {
    id: "rel-01",
    title: "[LATEST RELEASE TITLE]",
    type: "Album",
    year: "[YEAR]",
    trackCount: "[00] tracks",
    state: "released",
    note: "Out now on all platforms.",
    href: "",
    artwork: "/images/music/blank-sleeve.webp",
    alt: "A blank paper record sleeve lying on a dark wooden surface",
  },
  {
    id: "rel-02",
    title: "[FEATURED SINGLE]",
    type: "Single",
    year: "[YEAR]",
    state: "released",
    note: "Featured track from the current era.",
    href: "",
    artwork: "/images/music/stage-haze.webp",
    alt: "Amber and crimson stage-light beams cutting through haze in a dark room",
  },
  {
    id: "rel-03",
    title: "[EP TITLE]",
    type: "EP",
    year: "[YEAR]",
    trackCount: "[00] tracks",
    state: "released",
    note: "Earlier release from the catalogue.",
    href: "",
    artwork: "/images/music/lacquer-abstract.webp",
    alt: "A close abstract study of warm brass and lacquer under raking light",
  },
];

export const UPCOMING: Release[] = [
  {
    id: "up-01",
    title: "[UPCOMING RELEASE TITLE]",
    type: "Album",
    year: "[YEAR]",
    state: "upcoming",
    note: "Announced. Release date confirmed to cardholders first.",
    alt: "Artwork for the upcoming release",
  },
];

export const EARLY_ACCESS: Release[] = [
  {
    id: "ea-01",
    title: "[UNRELEASED TRACK — WORKING TITLE]",
    type: "Single",
    year: "[YEAR]",
    state: "early",
    requires: "fan-card",
    note: "Private listening link shared with eligible cardholders.",
  },
  {
    id: "ea-02",
    title: "[UNRELEASED TRACK — WORKING TITLE]",
    type: "Single",
    year: "[YEAR]",
    state: "early",
    requires: "membership",
    note: "Listening group material. Members are invited to send feedback.",
  },
  {
    id: "ea-03",
    title: "[DEMO / ALTERNATE VERSION]",
    type: "Live",
    year: "[YEAR]",
    state: "early",
    requires: "membership",
    note: "Rehearsal recording held inside the member tier only.",
  },
];
