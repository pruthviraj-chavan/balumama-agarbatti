import type { Metadata } from "next";
import {
  Instrument_Serif,
  Tiro_Devanagari_Marathi,
  Rozha_One,
  Anek_Devanagari,
} from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/brand";
import { buildHomeJsonLd } from "@/lib/seo";
import { LanguageProvider } from "@/components/LanguageProvider";
import { QuoteDrawerProvider } from "@/components/QuoteDrawerProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionController } from "@/components/MotionController";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro",
  display: "swap",
});

const rozhaOne = Rozha_One({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-rozha",
  display: "swap",
});

const anekDevanagari = Anek_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-anek",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: `${BRAND.nameEn} | ${BRAND.nameMr} — Pure Devotion, Divine Fragrance`,
    template: `%s | ${BRAND.nameEn} (${BRAND.nameMr})`,
  },
  description:
    "Balumama Agarbatti (बाळूमामा अगरबत्ती), Gajargaon, Tal. Ajara, Dist. Kolhapur — Premium wholesale & retail handcrafted natural incense sticks in Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi, Natural Loban & Kasturi.",
  keywords: [
    "Balumama Agarbatti",
    "बाळूमामा अगरबत्ती",
    "Agarbatti Wholesale Kolhapur",
    "Ajara Gajargaon Agarbatti",
    "Natural Agarbatti Maharashtra",
    "Mogra Chandan Gulab Loban Kasturi Agarbatti",
    "Handcrafted Incense Sticks Wholesale",
    "Puja Agarbatti Supplier Kolhapur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["mr_IN"],
    url: BRAND.siteUrl,
    siteName: `${BRAND.nameEn} (${BRAND.nameMr})`,
    title: `${BRAND.nameEn} | ${BRAND.nameMr} — Wholesale & Sacred Fragrance`,
    description:
      "Handcrafted traditional, floral & Ayurvedic incense sticks available wholesale from Gajargaon, Ajara, Kolhapur. Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi, Loban & Kasturi.",
    images: [
      {
        url: "/images/hero-sanctum.webp",
        width: 1600,
        height: 893,
        alt: "Balumama Agarbatti — Sacred Temple Altar & Luxury Incense Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.nameEn} | ${BRAND.nameMr}`,
    description:
      "Pure Devotion, Divine Fragrance — Wholesale Natural Incense Sticks from Gajargaon, Ajara, Kolhapur.",
    images: ["/images/hero-sanctum.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildHomeJsonLd();

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${tiroMarathi.variable} ${rozhaOne.variable} ${anekDevanagari.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased selection:bg-maroon selection:text-champagne">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <QuoteDrawerProvider>
            <MotionController>
              <SiteHeader />
              <main id="main-content">{children}</main>
              <SiteFooter />
            </MotionController>
          </QuoteDrawerProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
