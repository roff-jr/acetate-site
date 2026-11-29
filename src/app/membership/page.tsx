import { ProgramPage } from "@/components/programs/ProgramPage";
import { pageMetadata } from "@/lib/seo";
import { BRAND } from "@/config/site";

export const metadata = pageMetadata({
  title: "Membership",
  description: `The inner tier of the ${BRAND.name} community. Members receive complimentary tickets to eligible shows plus up to 3 additional tickets for selected shows, a seat in the listening group for unreleased music, and free access to selected donation and charity programmes.`,
  path: "/membership",
});

export default function MembershipPage() {
  return <ProgramPage programId="membership" />;
}
