"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { PRODUCTS, type ProductCategory } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { BRAND } from "@/data/brand";

export function CatalogBrowser() {
  const [category, setCategory] = useState<"all" | ProductCategory>("all");

  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <div className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-sandstone pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-marathi text-lg font-medium text-maroon">
              {BRAND.wholesaleBadgeMr}
            </p>
            <h1 className="mt-1 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Complete Balumama Agarbatti Collection
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              All 8 Signature Box fragrances (including Lavender & Champa), 5 Aroma-Lock Natural Pouches, plus our New 100g Silver Value Pack (₹80 MRP) & Retail Hanging Ladi Strips from Gajargaon, Ajara.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Fragrances (15)" },
                { id: "signature-box", label: "Signature Boxes (8)" },
                { id: "natural-pouch", label: "Natural Pouches (5)" },
                { id: "value-pack", label: "100g Pack & Ladi (2)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`min-h-[42px] rounded-full px-5 py-2 text-xs font-semibold transition-colors active:scale-[0.96] sm:text-sm ${
                  category === tab.id
                    ? "bg-maroon text-cream"
                    : "border border-sandstone bg-cream-soft text-ink hover:border-maroon"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              variant="light-surface"
            />
          ))}

          {category === "all" && (
            <article className="catalog-card flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 bg-maroon-deep p-5 text-cream shadow-[0_14px_34px_rgba(24,5,9,0.18)]">
              <div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl editorial-image-outline-dark">
                  <Image
                    src="/images/banner-silver-value-packs.webp"
                    alt="Complete Wholesale Dealer Trial Carton combining boxes, zipper pouches, 100g silver packs & ladi strips"
                    width={600}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-ink">
                    Wholesale Master Mix
                  </span>
                </div>
                <p className="mt-4 font-marathi text-base font-medium text-gold-bright">
                  सर्व १५ प्रकारांचा होलसेल नमुना पॅक
                </p>
                <h3 className="font-display text-2xl leading-tight text-cream">
                  Complete Dealer Trial Carton
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-champagne/85">
                  Combine Signature Boxes, Zipper Pouches, 100g Silver Packs & Ladi Strips in one factory dispatch from Gajargaon.
                </p>
              </div>

              <div className="mt-4">
                <Link
                  href="/wholesale/"
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-gold px-4 py-2 text-xs font-bold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>View Wholesale Rate Tiers</span>
                </Link>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
