"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, ArrowRight, Eye, Plus, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { useLanguage } from "@/components/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawerProvider";

const POUCH_PRODUCTS = PRODUCTS.filter((p) => p.category === "natural-pouch");

export function PouchExplorerSection() {
  const { mode } = useLanguage();
  const { addItem } = useQuoteDrawer();
  const [selectedSlug, setSelectedSlug] = useState<string>(POUCH_PRODUCTS[0].slug);
  const [showRealFactoryPhoto, setShowRealFactoryPhoto] = useState(false);

  const active =
    POUCH_PRODUCTS.find((p) => p.slug === selectedSlug) ?? POUCH_PRODUCTS[0];

  return (
    <section className="bg-cream-soft py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Panoramic Studio Visual / Real Stock Toggle */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl bg-cream p-2.5 shadow-[0_18px_46px_rgba(36,20,16,0.09)]">
              <div
                data-image-reveal
                className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-sandstone/40 editorial-image-outline"
              >
                <Image
                  src={
                    showRealFactoryPhoto
                      ? "/images/real-pouches-pack.webp"
                      : "/images/banner-pouch-collection.webp"
                  }
                  alt={
                    showRealFactoryPhoto
                      ? "Original Balumama Agarbatti retail foil pouches in Loban, Gulab, Mogra, Chandan & Kasturi"
                      : "Balumama Agarbatti Natural Foil Pouch Collection — Loban, Gulab, Mogra, Chandan, Kasturi"
                  }
                  width={1600}
                  height={893}
                  className="h-full w-full object-cover transition-transform duration-700"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3">
                <p className="text-xs font-medium text-ink-muted">
                  {showRealFactoryPhoto
                    ? "Authentic Factory Zipper Pouches (गजरगाव, आजरा स्टॉक)"
                    : "5 Aroma-Lock Foil Pouches • Wholesale Stock Ready"}
                </p>
                <button
                  type="button"
                  onClick={() => setShowRealFactoryPhoto((v) => !v)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-maroon/25 bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-cream active:scale-[0.96]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>
                    {showRealFactoryPhoto
                      ? "View Studio Edition"
                      : "See Real Factory Pouches"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive Pouch Selector */}
          <div className="lg:col-span-5" data-reveal="fade-up">
            <p className="font-marathi text-lg font-medium text-maroon">
              प्रीमियम झिपर पाऊच मालिका — होलसेल स्टॉक तयार
            </p>
            <h2 className="mt-1 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl text-balance-heading">
              Five Signature Pouches, Sealed for Purity
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {mode === "mr"
                ? "लोबान, गुलाब, मोगरा, चंदन आणि कस्तुरी — ताज्या सुगंधासाठी एअर-टाइट लॅमिनेटेड पाऊच पॅकिंग."
                : "Fast-moving laminated pouches engineered to keep natural floral oils fresh across monsoon and summer retail shelves."}
            </p>

            {/* Fragrance Selector Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {POUCH_PRODUCTS.map((item) => {
                const isActive = item.slug === active.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setSelectedSlug(item.slug)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.96] ${
                      isActive
                        ? "bg-maroon text-cream shadow-sm"
                        : "border border-sandstone bg-cream text-ink hover:border-maroon/50"
                    }`}
                  >
                    <span className="font-marathi mr-1">
                      {item.nameMr.replace(" पाऊच", "")}
                    </span>
                    <span className="opacity-75">
                      • {item.nameEn.replace("Natural ", "").replace(" Pouch", "").replace(" Premium", "")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Pouch Detail Card */}
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-sandstone bg-cream p-4 shadow-sm sm:flex-row sm:items-center">
              <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-xl editorial-image-outline">
                <Image
                  src={active.image}
                  alt={`${active.nameEn} (${active.nameMr})`}
                  width={300}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-marathi text-base font-medium text-maroon">
                  {active.nameMr}
                </p>
                <h3 className="font-display text-2xl leading-tight text-ink">
                  {active.nameEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {mode === "mr" ? active.descriptionMr : active.descriptionEn}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {active.notes.map((note) => (
                    <span
                      key={note}
                      className="inline-flex items-center gap-1 rounded-md bg-cream-soft px-2 py-1 text-[11px] font-medium text-ink"
                    >
                      <Sparkles className="h-3 w-3 text-gold-dark" />
                      {note}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => addItem(active.slug, 2)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-maroon px-4 py-2 text-xs font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
                  >
                    <Plus className="h-3.5 w-3.5 text-gold-bright" />
                    <span>Add Bundle (20 Pouches)</span>
                  </button>
                  <Link
                    href={`/products/${active.slug}/`}
                    className="inline-flex min-h-[40px] items-center gap-1 px-2 text-xs font-semibold text-maroon hover:underline"
                  >
                    <span>Full Specs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs text-ink-muted">
              <Flame className="h-4 w-4 text-gold-dark" />
              <span className="tabular-nums">
                Average Burn: {active.burnTime} • Wholesale Pack: {active.wholesaleMoq}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
