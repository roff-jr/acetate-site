import { PageHeader } from "@/components/layout/PageHeader";
import { MusicSection } from "@/components/sections/MusicSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { BRAND } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Music & releases",
  description: `Latest releases, featured songs and upcoming records from ${BRAND.name}, plus selected unreleased material shared privately with eligible Fan Card holders and members.`,
  path: "/music",
});

export default function MusicPage() {
  return (
    <>
      <PageHeader
        title="Released, unreleased, and the part in between."
        lead="Everything released is open to everyone. Selected unreleased material is shared privately with eligible cardholders and members, at the artist's discretion."
        breadcrumb={[{ label: "Music", href: "/music" }]}
      />
      <MusicSection showIntro={false} />
      <FinalCta />
    </>
  );
}
