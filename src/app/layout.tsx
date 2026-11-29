import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { BRAND } from "@/config/site";
import { SITE_URL } from "@/lib/seo";
import { ApplyProvider } from "@/components/apply/ApplyProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

/**
 * One typeface, three voices. Archivo is a variable family with both a weight
 * and a width axis, which is what lets display type run expanded and tight
 * while data rows run narrow and tabular — without a second font request.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description: `Join the official ${BRAND.name} community. Fan Card holders get discounted access to eligible shows and early access to selected music. Members receive complimentary tickets to eligible shows, a seat in the listening group and access to selected community programmes.`,
  applicationName: BRAND.name,
  keywords: [
    `${BRAND.name} fan card`,
    `${BRAND.name} membership`,
    `${BRAND.name} official fan club`,
    "artist fan membership",
    "music community membership",
    "concert ticket discounts",
    "brand partnership music",
  ],
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  publisher: BRAND.legalEntity,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "en_GB",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: `Fan Card, Membership and Partnership — three ways to be part of the official ${BRAND.name} community.`,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: `Fan Card, Membership and Partnership — three ways to be part of the official ${BRAND.name} community.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // TODO: add the verification tokens once the search consoles are set up.
  // verification: { google: "", other: { "facebook-domain-verification": "" } },
  formatDetection: { telephone: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14110f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only fixed left-4 top-4 z-[100] bg-bone px-4 py-3 text-xs font-semibold tracking-[0.1em] text-ink uppercase"
        >
          Skip to content
        </a>
        <ApplyProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ApplyProvider>
      </body>
    </html>
  );
}
