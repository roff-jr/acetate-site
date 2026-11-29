import { ProgramPage } from "@/components/programs/ProgramPage";
import { pageMetadata } from "@/lib/seo";
import { BRAND } from "@/config/site";

export const metadata = pageMetadata({
  title: "Fan Card",
  description: `Become officially connected to ${BRAND.name}. The Fan Card gives cardholders up to 80% off eligible show tickets, early access to selected unreleased songs, announcements before the general public, and eligibility to apply for Membership.`,
  path: "/fan-card",
});

export default function FanCardPage() {
  return <ProgramPage programId="fan-card" />;
}
