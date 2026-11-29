import { BRAND } from "@/config/site";

/**
 * ============================================================================
 * ABOUT — the brand story
 * ============================================================================
 * The copy is built on what the name actually means. An acetate is the
 * one-off disc cut straight from the master before a record is pressed: only
 * a handful exist, they go to the few people whose response can still change
 * the record, and they wear a little thinner with every play.
 *
 * That is the whole proposition of the community in one object, so the
 * writing leans on it rather than on generic fan-club language.
 *
 * Keep any edits factual. The details below about how acetates are cut and
 * how they wear are true, and the brand is weaker if they stop being.
 * ============================================================================
 */

/** The definition block shown on the homepage and at the top of /about. */
export const DEFINITION = {
  word: "acetate",
  pronunciation: "/ˈasɪteɪt/",
  partOfSpeech: "noun",
  sense: "A one-off disc cut straight from the master, before a record is pressed. Only a handful are ever made. They go to the few people whose response can still change the record — and they wear a little thinner with every play.",
  note: "Also called a lacquer, a reference disc, or — in sound-system culture — a dubplate.",
} as const;

export const ABOUT = {
  heading: "Named after the copy almost nobody hears.",
  lead: `Before a record is pressed, one disc is cut straight from the master so that a few people can hear what it has become. That disc is an acetate.`,
  body: [
    `Only a handful are ever cut, and the surface is soft — every play wears the groove down a little, so each listen costs something. They do not go to the biggest audience. They go to the most useful one: the people whose response can still change the record while changing it is possible.`,
    `For most of music history, being a fan meant waiting. Waiting for the announcement, waiting for the on-sale, waiting to find out whether you got a ticket. The people who cared most often found out last, and paid the most for the privilege.`,
    `${BRAND.name} inverts that. Cardholders and members hear first, pay less where we can arrange it, and are given a real seat at the table — including the uncomfortable part, where unfinished music is played to people whose opinion actually counts.`,
    `What you can expect is specific rather than sentimental: a credential with your name and number on it, honest information about what is eligible and what is not, access that arrives before the public announcement, and a route into the community and charity work the programme supports.`,
  ],
  /** The four relationships the community connects. */
  pillars: [
    {
      title: "Fans",
      detail:
        "Recognised by name and card number rather than by follower count. The community exists for the people in it.",
    },
    {
      title: "Music",
      detail:
        "Selected unreleased material reaches the community first — at the stage where what you think of it can still change it.",
    },
    {
      title: "Events",
      detail:
        "Discounted and complimentary access to eligible shows, with advance information so the people who care most are not the ones who miss out.",
    },
    {
      title: "Community",
      detail:
        "Donation, charity and volunteer initiatives the programme runs or takes part in, with members given free access to selected programmes.",
    },
  ],
  /** Plain-language statement of why the programme is paid. */
  whyPaid: `The programme charges a fee because the fee is what funds it: the ticket allocations, the private listening infrastructure, the community initiatives and the people who run them. A small, paid community is also the only honest way to keep unreleased work in a circle small enough to stay private. The fee is stated up front, the conditions are written down, and the payment options are confirmed by a person before you pay anything.`,
} as const;
