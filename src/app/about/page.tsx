import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Our Heritage & Gajargaon Craft",
  description:
    "Discover the heritage of Balumama Agarbatti in Gajargaon, Taluka Ajara, District Kolhapur — handcrafted traditional, floral, and Ayurvedic incense sticks led by Mrs. Surekha Ashok Patil & Shri Ashok Baburao Patil.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-marathi text-lg font-medium text-maroon">
              {BRAND.invocationTop}
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Crafted with Devotion in Gajargaon, Kolhapur
            </h1>
            <p className="mt-4 font-marathi text-xl leading-relaxed text-maroon">
              {BRAND.devotionalSloganMr}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Balumama Agarbatti was founded with a singular commitment: to deliver genuinely pure, long-lasting, soothing natural incense sticks that honor daily home worship and temple traditions across Maharashtra.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Operated from At Post Gajargaon, Taluka Ajara, District Kolhapur (Pin 416502) by proprietors{" "}
              <strong className="font-semibold text-ink">
                {BRAND.proprietors[0].nameEn} ({BRAND.proprietors[0].nameMr})
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-ink">
                {BRAND.proprietors[1].nameEn} ({BRAND.proprietors[1].nameMr})
              </strong>
              , we supply both retail packs and direct wholesale cartons across India.
            </p>

            <div className="mt-8 rounded-2xl border border-sandstone bg-cream-soft p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                <div>
                  <p className="font-marathi text-base font-semibold text-ink">
                    {BRAND.address.mrFull}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {BRAND.address.enFull}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+91${p.raw}`}
                    className="tabular-nums inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-semibold text-cream hover:bg-maroon-deep"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-bright" />
                    <span>{p.formatted}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-cream hover:bg-maroon-deep"
              >
                <span>Browse All Fragrances</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/wholesale/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-maroon/25 bg-cream-soft px-6 py-2.5 text-sm font-semibold text-maroon hover:bg-maroon hover:text-cream"
              >
                <span>Wholesale Partnership</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-sandstone bg-cream-soft p-3 shadow-[0_18px_46px_rgba(36,20,16,0.09)]">
              <Image
                src="/images/artisan-craft-kolhapur.webp"
                alt="Artisans hand-rolling Balumama Agarbatti in Ajara, Kolhapur"
                width={1200}
                height={896}
                loading="eager"
                className="h-auto w-full rounded-2xl object-cover editorial-image-outline"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
