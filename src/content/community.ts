/**
 * COMMUNITY & CHARITY
 * Keep claims factual. Do not state amounts raised, name a charity or imply a
 * formal relationship with an organisation unless it is documented and agreed.
 */
export type Initiative = {
  id: string;
  name: string;
  kind: "Community project" | "Donation programme" | "Charity event" | "Volunteering";
  detail: string;
  /** Who can take part. */
  access: string;
  image?: string;
  alt?: string;
};

export const INITIATIVES: Initiative[] = [
  {
    id: "init-01",
    name: "[COMMUNITY PROJECT NAME]",
    kind: "Community project",
    detail:
      "A community-led project built around music access in the areas the programme works in. Scope and partners are confirmed before each cycle opens.",
    access: "Open to members and cardholders.",
    alt: "Community project participants",
  },
  {
    id: "init-02",
    name: "[DONATION PROGRAMME NAME]",
    kind: "Donation programme",
    detail:
      "A selected donation programme members may take part in at no additional cost. Recipients and reporting are published at the start of each cycle.",
    access: "Members. Free access as part of membership.",
    alt: "Donation programme",
  },
  {
    id: "init-03",
    name: "[CHARITY EVENT NAME]",
    kind: "Charity event",
    detail:
      "A show or gathering held in support of a cause the community has committed to, announced with the cause named in advance.",
    access: "Members first, then cardholders where capacity allows.",
    alt: "Charity event audience",
  },
  {
    id: "init-04",
    name: "[VOLUNTEER PROGRAMME NAME]",
    kind: "Volunteering",
    detail:
      "Hands-on roles at selected events and projects for community members who want to contribute time rather than money.",
    access: "Open to members and cardholders where roles are available.",
    alt: "Volunteers at an event",
  },
];

export const COMMUNITY_DISCLAIMER =
  "Community and charity initiatives are confirmed on a cycle-by-cycle basis. Participating organisations, causes and any reporting are named when each initiative is announced. Access to selected donation and charity programmes is included for members, subject to eligibility and availability.";
