import { ProgramPage } from "@/components/programs/ProgramPage";
import { pageMetadata } from "@/lib/seo";
import { BRAND } from "@/config/site";

export const metadata = pageMetadata({
  title: "Partnership",
  description: `Brand, event, media, promotional and strategic partnerships with ${BRAND.name}. For brands, businesses, promoters, creators and organisations looking to collaborate on releases, shows, campaigns and co-branded projects.`,
  path: "/partnership",
});

export default function PartnershipPage() {
  return <ProgramPage programId="partnership" />;
}
