"use client";

import React, { useState } from "react";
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
              All 6 Signature Luxury Box varieties and 5 Aroma-Lock Natural Pouches crafted in Gajargaon, Ajara, Kolhapur.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Fragrances (11)" },
                { id: "signature-box", label: "Signature Boxes (6)" },
                { id: "natural-pouch", label: "Natural Pouches (5)" },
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
        </div>
      </div>
    </div>
  );
}
