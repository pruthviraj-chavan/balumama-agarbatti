"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Flame, Plus, ArrowUpRight } from "lucide-react";
import type { AgarbattiProduct } from "@/data/catalog";
import { useLanguage } from "@/components/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawerProvider";

export function ProductCard({
  product,
  variant = "dark-surface",
}: {
  product: AgarbattiProduct;
  variant?: "dark-surface" | "light-surface";
}) {
  const { mode } = useLanguage();
  const { addItem } = useQuoteDrawer();

  const isDark = variant === "dark-surface";

  return (
    <article
      className={`catalog-card group flex flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1 ${
        isDark
          ? "bg-cream text-ink shadow-[0_14px_34px_rgba(24,5,9,0.28)]"
          : "border border-sandstone bg-cream-soft/80 text-ink shadow-[0_8px_24px_rgba(36,20,16,0.06)]"
      }`}
    >
      {/* Product Frame (Concentric radius: outer 16px, inner 12px on 8px padding) */}
      <div className="p-2 pb-0">
        <Link
          href={`/products/${product.slug}/`}
          className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-cream-soft editorial-image-outline"
        >
          <Image
            src={product.image}
            alt={`${product.nameEn} — ${product.nameMr} | Balumama Agarbatti`}
            width={600}
            height={800}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
          />

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-maroon px-2.5 py-1 text-[11px] font-semibold text-cream shadow-sm">
              {mode === "mr" ? product.badgeMr : product.badgeEn}
            </span>
          </div>

          <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-maroon opacity-0 shadow-md backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      {/* Product Copy */}
      <div className="flex flex-1 flex-col p-4 pt-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-marathi text-base font-medium leading-snug text-maroon">
              {product.nameMr}
            </p>
            <h3 className="font-display text-2xl leading-tight tracking-tight text-ink">
              {product.nameEn}
            </h3>
          </div>
          <span className="shrink-0 rounded-md bg-sandstone/70 px-2 py-1 text-[10px] font-semibold tracking-wider text-ink-muted uppercase">
            {product.fragranceFamily}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
          {mode === "mr" ? product.idealForMr : product.subtitleEn}
          {mode === "bilingual" && ` · ${product.idealForMr}`}
        </p>

        <div className="mt-3 flex items-center gap-3 border-t border-sandstone/80 pt-3 text-xs text-ink-muted">
          <span className="tabular-nums inline-flex items-center gap-1 font-medium text-ink">
            <Flame className="h-3.5 w-3.5 text-gold-dark" />
            {product.burnTime}
          </span>
          <span className="text-sandstone">•</span>
          <span className="truncate">{product.wholesaleMoq}</span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => addItem(product.slug, 1)}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-maroon px-3.5 py-2 text-xs font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
          >
            <Plus className="h-3.5 w-3.5 text-gold-bright" />
            <span>
              {mode === "mr" ? "होलसेल यादीत जोडा" : "Add to Quote"}
            </span>
          </button>

          <Link
            href={`/products/${product.slug}/`}
            aria-label={`View details for ${product.nameEn}`}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-sandstone bg-cream-soft px-3 text-xs font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon active:scale-[0.96]"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
