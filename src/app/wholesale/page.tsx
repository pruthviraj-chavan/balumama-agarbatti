import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PackageCheck, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/catalog";
import { WholesaleInquirySection } from "@/components/WholesaleInquirySection";

export const metadata: Metadata = {
  title: "Wholesale Agarbatti Supplier — Kolhapur, Ajara & All Maharashtra",
  description:
    "Order Balumama Agarbatti wholesale direct from Gajargaon, Ajara, Kolhapur. Factory-direct margins for kirana stores, puja bhandars, mandirs, and regional distributors.",
  alternates: {
    canonical: "/wholesale/",
  },
};

export default function WholesalePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-maroon-deep py-20 text-cream sm:py-28">
        <Image
          src="/images/banner-festive-wholesale.webp"
          alt="Balumama Agarbatti Wholesale Chest & Bulk Supply"
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover object-center opacity-40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-marathi text-xl text-gold-bright">
              {BRAND.wholesaleBadgeMr}
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight text-cream sm:text-6xl">
              Direct Wholesale Supply from Kolhapur
            </h1>
            <p className="mt-4 text-base leading-relaxed text-champagne/90">
              Partner with Balumama Agarbatti ({BRAND.address.mrShort}) for high-turnover natural incense stick boxes and moisture-proof zipper pouches trusted by devotees and retailers across Western Maharashtra and Konkan.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#wholesale-inquiry"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
              >
                <span>Build Wholesale Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/products/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-champagne/40 px-6 py-3 text-sm font-semibold text-cream hover:bg-maroon"
              >
                <span>View All {PRODUCTS.length} Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-sandstone bg-cream-soft p-6">
              <PackageCheck className="h-7 w-7 text-maroon" />
              <h2 className="mt-4 font-display text-2xl text-ink">
                Kirana & Puja Bhandar Packs
              </h2>
              <p className="mt-1 font-marathi text-base text-maroon">
                किरणा दुकान व पूजा भांडार साठी आकर्षक मार्जिन
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Eye-catching retail boxes and hang-ready laminated pouches with fast shelf movement across Mogra, Chandan, Gulab, Loban & Kasturi.
              </p>
            </div>

            <div className="rounded-2xl border border-sandstone bg-cream-soft p-6">
              <ShieldCheck className="h-7 w-7 text-maroon" />
              <h2 className="mt-4 font-display text-2xl text-ink">
                Mandir Trust & Saptah Bulk
              </h2>
              <p className="mt-1 font-marathi text-base text-maroon">
                मंदिर देवस्थान, सप्ताह व धार्मिक कार्यक्रमांसाठी पुरवठा
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Consistent aroma and gentle low-smoke burn crafted specifically for daily temple aartis, parayan, and festival seasons.
              </p>
            </div>

            <div className="rounded-2xl border border-sandstone bg-cream-soft p-6">
              <Truck className="h-7 w-7 text-maroon" />
              <h2 className="mt-4 font-display text-2xl text-ink">
                Ajara to Pan-Maharashtra Dispatch
              </h2>
              <p className="mt-1 font-marathi text-base text-maroon">
                कोल्हापूर, कोकण, गोवा, सांगली व पुण्यात जलद पुरवठा
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Reliable transport dispatch from Gajargaon, Taluka Ajara, Dist. Kolhapur (Pin 416502).
              </p>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-sandstone bg-cream-soft">
            <div className="border-b border-sandstone bg-maroon px-6 py-4 text-cream">
              <h2 className="font-display text-2xl">
                Wholesale SKU Reference — होलसेल यादी
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-sandstone bg-cream text-xs font-semibold text-ink-muted uppercase">
                  <tr>
                    <th className="px-6 py-3">SKU</th>
                    <th className="px-6 py-3">Fragrance (English & मराठी)</th>
                    <th className="px-6 py-3">Format</th>
                    <th className="px-6 py-3">Wholesale Pack</th>
                    <th className="px-6 py-3">Burn Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sandstone/70">
                  {PRODUCTS.map((p) => (
                    <tr key={p.slug} className="hover:bg-cream/80">
                      <td className="tabular-nums px-6 py-3 font-mono text-xs text-ink-muted">
                        {p.sku}
                      </td>
                      <td className="px-6 py-3">
                        <Link
                          href={`/products/${p.slug}/`}
                          className="font-semibold text-maroon hover:underline"
                        >
                          {p.nameEn}
                        </Link>
                        <span className="ml-2 font-marathi text-ink">
                          ({p.nameMr})
                        </span>
                      </td>
                      <td className="px-6 py-3 text-ink-muted">{p.packFormat}</td>
                      <td className="px-6 py-3 font-medium text-ink">
                        {p.wholesaleMoq}
                      </td>
                      <td className="tabular-nums px-6 py-3 text-ink-muted">
                        {p.burnTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <WholesaleInquirySection />
    </>
  );
}
