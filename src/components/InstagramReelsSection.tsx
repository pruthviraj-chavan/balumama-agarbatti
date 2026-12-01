"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Play, ExternalLink, X, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { getProductBySlug } from "@/data/catalog";

type ReelItem = (typeof BRAND.instagram.reels)[number];

export function InstagramReelsSection() {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  return (
    <section
      id="instagram-reels"
      className="scroll-mt-28 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal="fade-up">
            <p className="font-marathi text-lg font-medium text-maroon">
              भक्तीचे क्षण आणि निर्मितीचा प्रवास • @balumama_agarbatti
            </p>
            <h2 className="mt-1 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl text-balance-heading">
              Devotional Stories & Reels
            </h2>
          </div>

          <a
            href={BRAND.instagram.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-maroon/25 bg-cream-soft px-5 py-2.5 text-sm font-semibold text-maroon transition-colors hover:bg-maroon hover:text-cream active:scale-[0.96]"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow {BRAND.instagram.handle}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div
          data-reveal-group
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {BRAND.instagram.reels.map((reel) => {
            const product = getProductBySlug(reel.featuredProductSlug);
            return (
              <article
                key={reel.id}
                data-reveal-item
                className="group flex flex-col overflow-hidden rounded-2xl border border-sandstone bg-cream-soft p-2.5 shadow-[0_10px_28px_rgba(36,20,16,0.06)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-maroon-deep editorial-image-outline">
                  <Image
                    src={reel.poster}
                    alt={`${reel.titleEn} — ${reel.titleMr}`}
                    width={600}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241410]/85 via-[#241410]/15 to-transparent" />

                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#241410]/70 px-3 py-1 text-[11px] font-semibold text-champagne backdrop-blur-sm">
                    <Instagram className="h-3.5 w-3.5 text-gold-bright" />
                    <span>{reel.durationLabel}</span>
                  </div>

                  {/* Centered Interactive Reel Trigger */}
                  <button
                    type="button"
                    onClick={() => setActiveReel(reel)}
                    aria-label={`Preview reel: ${reel.titleEn}`}
                    className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-bright/70 bg-maroon/85 text-cream shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 active:scale-[0.96]"
                  >
                    <Play className="ml-0.5 h-6 w-6 fill-gold-bright text-gold-bright" />
                  </button>

                  <div className="absolute inset-x-4 bottom-4 text-cream">
                    <p className="font-marathi text-base leading-snug text-gold-bright">
                      {reel.titleMr}
                    </p>
                    <h3 className="font-display text-2xl leading-tight">
                      {reel.titleEn}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-champagne/85">
                      {reel.captionEn}
                    </p>
                  </div>
                </div>

                {/* Linked Product Pill (matching Nirmalaya video-product tag) */}
                {product && (
                  <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl bg-cream p-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Image
                        src={product.image}
                        alt={product.nameEn}
                        width={48}
                        height={64}
                        className="h-12 w-10 shrink-0 rounded-lg object-cover editorial-image-outline"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-marathi text-xs font-semibold text-maroon">
                          {product.nameMr}
                        </p>
                        <p className="truncate text-xs font-semibold text-ink">
                          {product.nameEn}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/products/${product.slug}/`}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-sandstone px-2.5 text-xs font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
                      >
                        <span>View</span>
                      </Link>
                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${reel.titleEn} on Instagram`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-maroon text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Reel Spotlight Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.titleEn}
          onClick={() => setActiveReel(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241410]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-cream text-ink shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel spotlight"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink shadow-md transition-transform hover:bg-cream active:scale-[0.96]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-maroon-deep">
              <Image
                src={activeReel.poster}
                alt={activeReel.titleEn}
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241410]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-5 text-cream">
                <p className="font-marathi text-base text-gold-bright">
                  {activeReel.titleMr}
                </p>
                <h3 className="font-display text-3xl leading-tight">
                  {activeReel.titleEn}
                </h3>
              </div>
            </div>

            <div className="p-6">
              <p className="font-marathi text-base leading-relaxed text-maroon">
                {activeReel.captionMr}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {activeReel.captionEn}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={activeReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-maroon px-5 py-2.5 text-sm font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
                >
                  <Instagram className="h-4 w-4 text-gold-bright" />
                  <span>Watch Reel on Instagram</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
