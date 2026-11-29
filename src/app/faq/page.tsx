import { PageHeader } from "@/components/layout/PageHeader";
import { Faq } from "@/components/sections/Faq";
import { TrustSection } from "@/components/sections/TrustSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { FAQ_FLAT } from "@/content/faq";
import { BRAND } from "@/config/site";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently asked questions",
  description: `How the ${BRAND.name} Fan Card, Membership and Partnership programmes work — eligibility, ticket discounts, complimentary member tickets, unreleased music access, payment, confirmation and application timelines.`,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQ_FLAT)) }}
      />
      <PageHeader
        title="Questions people actually ask."
        lead="Grouped by programme. If your question is not here, send it to the official address and a person will answer it."
        breadcrumb={[{ label: "FAQ", href: "/faq" }]}
      />
      <Faq />
      <TrustSection />
      <FinalCta />
    </>
  );
}
