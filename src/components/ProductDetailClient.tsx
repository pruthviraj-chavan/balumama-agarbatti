"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Flame,
  Ruler,
  Package,
  Sparkles,
  Plus,
  MessageCircle,
  Phone,
  CheckCircle2,
} from "lucide-react";
import type { AgarbattiProduct } from "@/data/catalog";
import { BRAND } from "@/data/brand";
import { useQuoteDrawer } from "@/components/QuoteDrawerProvider";

export function ProductDetailClient({
  product,
  related,
}: {
  product: AgarbattiProduct;
  related: AgarbattiProduct[];
}) {
  const { addItem } = useQuoteDrawer();
  const [cartons, setCartons] = useState(2);

  const whatsappDirect = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `नमस्कार बाळूमामा अगरबत्ती,\nमला "${product.nameEn} (${product.nameMr})" च्या ${cartons} होलसेल केससाठी (Wholesale Rate) कोटेशन हवे आहे.`
  )}`;

  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-maroon">
            Home
          </Link>
          <span>/</span>
          <Link href="/products/" className="hover:text-maroon">
            Products
          </Link>
          <span>/</span>
          <span className="font-semibold text-maroon">{product.nameEn}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sandstone bg-cream-soft p-3 shadow-[0_18px_46px_rgba(36,20,16,0.08)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl editorial-image-outline">
                <Image
                  src={product.image}
                  alt={`${product.nameEn} — ${product.nameMr}`}
                  width={750}
                  height={1000}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-maroon px-3.5 py-1.5 text-xs font-semibold text-cream">
                  {product.badgeEn} • {product.badgeMr}
                </span>
              </div>
            </div>
          </div>

          {/* Right Specifications */}
          <div className="lg:col-span-7">
            <Link
              href="/products/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to All Fragrances</span>
            </Link>

            <p className="mt-4 font-marathi text-2xl font-medium text-maroon sm:text-3xl">
              {product.nameMr}
            </p>
            <h1 className="mt-1 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              {product.nameEn}
            </h1>
            <p className="mt-2 font-marathi text-base text-ink-muted">
              {product.subtitleEn} • {product.subtitleMr}
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-sandstone bg-cream-soft p-5">
              <p className="font-marathi text-base leading-relaxed text-ink">
                {product.descriptionMr}
              </p>
              <p className="text-sm leading-relaxed text-ink-muted">
                {product.descriptionEn}
              </p>
            </div>

            {/* Key Specifications Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-sandstone bg-cream-soft p-3.5">
                <Flame className="h-4 w-4 text-maroon" />
                <p className="mt-2 text-[11px] text-ink-muted uppercase">Burn Time</p>
                <p className="tabular-nums text-sm font-semibold text-ink">
                  {product.burnTime}
                </p>
              </div>
              <div className="rounded-xl border border-sandstone bg-cream-soft p-3.5">
                <Ruler className="h-4 w-4 text-maroon" />
                <p className="mt-2 text-[11px] text-ink-muted uppercase">Stick Size</p>
                <p className="tabular-nums text-sm font-semibold text-ink">
                  {product.stickLength}
                </p>
              </div>
              <div className="rounded-xl border border-sandstone bg-cream-soft p-3.5">
                <Package className="h-4 w-4 text-maroon" />
                <p className="mt-2 text-[11px] text-ink-muted uppercase">Pack Type</p>
                <p className="text-sm font-semibold text-ink">{product.packFormat}</p>
              </div>
              <div className="rounded-xl border border-sandstone bg-cream-soft p-3.5">
                <CheckCircle2 className="h-4 w-4 text-maroon" />
                <p className="mt-2 text-[11px] text-ink-muted uppercase">Wholesale</p>
                <p className="text-sm font-semibold text-ink">{product.wholesaleMoq}</p>
              </div>
            </div>

            {/* Botanical Notes */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-maroon uppercase">
                Aromatic Notes • सुगंध घटक
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.notes.map((note) => (
                  <span
                    key={note}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sandstone bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-ink"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Wholesale Order Actions */}
            <div className="mt-8 rounded-2xl border border-gold/40 bg-maroon p-6 text-cream">
              <p className="font-marathi text-base text-gold-bright">
                {BRAND.wholesaleBadgeMr}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-xl border border-champagne/25 bg-maroon-deep px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setCartons((c) => Math.max(1, c - 1))}
                    className="h-9 w-9 text-base font-bold text-champagne hover:text-gold-bright"
                    aria-label="Decrease cases"
                  >
                    -
                  </button>
                  <span className="tabular-nums w-20 text-center text-xs font-semibold">
                    {cartons} Cases
                  </span>
                  <button
                    type="button"
                    onClick={() => setCartons((c) => c + 1)}
                    className="h-9 w-9 text-base font-bold text-champagne hover:text-gold-bright"
                    aria-label="Increase cases"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addItem(product.slug, cartons)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add to Wholesale Quote</span>
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-gold-bright/50 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-maroon-deep"
                >
                  <MessageCircle className="h-4 w-4 text-gold-bright" />
                  <span>Direct WhatsApp Inquiry</span>
                </a>
                <a
                  href={`tel:+91${BRAND.phones[0].raw}`}
                  className="tabular-nums inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-champagne/30 px-4 py-2 text-xs font-semibold text-champagne hover:bg-maroon-deep"
                >
                  <Phone className="h-4 w-4 text-gold-bright" />
                  <span>+91 80072 74802</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Fragrances */}
        <section className="mt-20 border-t border-sandstone pt-14">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Explore More Sacred Fragrances
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}/`}
                className="group overflow-hidden rounded-2xl border border-sandstone bg-cream-soft p-2.5 transition-transform hover:-translate-y-1"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl editorial-image-outline">
                  <Image
                    src={item.image}
                    alt={item.nameEn}
                    width={450}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-3">
                  <p className="font-marathi text-sm font-medium text-maroon">
                    {item.nameMr}
                  </p>
                  <p className="font-display text-xl text-ink">{item.nameEn}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
