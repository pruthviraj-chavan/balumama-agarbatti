"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowDown,
  Leaf,
  Wind,
  PackageCheck,
  Sparkles,
  ShieldCheck,
  Truck,
  CheckCircle2,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { COLLECTIONS, PRODUCTS, type ProductCategory } from "@/data/catalog";
import { FAQS } from "@/data/faq";
import { AmbientIncenseCanvas } from "@/components/AmbientIncenseCanvas";
import { ProductCard } from "@/components/ProductCard";
import { PouchExplorerSection } from "@/components/PouchExplorerSection";
import { NewPackingShowcaseSection } from "@/components/NewPackingShowcaseSection";
import { InstagramReelsSection } from "@/components/InstagramReelsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WholesaleInquirySection } from "@/components/WholesaleInquirySection";
import { useLanguage } from "@/components/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawerProvider";

const MARQUEE_SCENTS = [
  "मोगरा • Mogra",
  "चंदन • Chandan",
  "गुलाब • Gulab",
  "लॅव्हेन्डर • Lavender",
  "चंपा • Champa",
  "केवडा • Kevda",
  "सुगंधी • Sugandhi",
  "प्रोम्वेदी • Promvedi",
  "नेचरल लोबान • Natural Loban",
  "कस्तुरी • Kasturi",
  "१०० ग्रॅम सिल्व्हर पॅक • MRP ₹80",
  "होलसेल लडी पॅक • Hanging Strips",
  "होलसेलमध्ये उपलब्ध • Gajargaon, Ajara",
];

const TRUST_ICONS = {
  natural: Leaf,
  "low-smoke": Wind,
  wholesale: PackageCheck,
  artisan: Sparkles,
  "moisture-seal": ShieldCheck,
  dispatch: Truck,
} as const;

export function HomeExperience() {
  const { mode } = useLanguage();
  const { openDrawer } = useQuoteDrawer();
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>(
    "all"
  );
  const catalogGridRef = useRef<HTMLDivElement | null>(null);
  const isFirstTabRender = useRef(true);

  useGSAP(
    () => {
      if (isFirstTabRender.current) {
        isFirstTabRender.current = false;
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".catalog-card",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: catalogGridRef, dependencies: [activeCategory] }
  );

  const visibleProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* 1. CINEMATIC HERO SANCTUM */}
      <section
        data-parallax-section
        className="relative flex min-h-[88dvh] items-center overflow-hidden bg-maroon-deep text-cream"
      >
        <div
          data-parallax-layer
          data-speed="0.12"
          className="absolute inset-0 -top-[6%] h-[112%] w-full"
        >
          <Image
            src="/images/hero-sanctum.webp"
            alt="Balumama Agarbatti luxury temple incense collection on carved rosewood altar with glowing diyas"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[28%_center] lg:object-center"
          />
        </div>

        {/* Rich Editorial Contrast Overlay (preserves left altar glow, ensures crisp text right) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2C0710]/95 via-[#3B0B17]/70 to-[#2C0710]/30 lg:bg-gradient-to-r lg:from-[#2C0710]/20 lg:via-[#3B0B17]/65 lg:to-[#2C0710]/95"
        />

        {/* Bounded Ambient Rising Incense Embers */}
        <AmbientIncenseCanvas className="opacity-85" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          {/* Left Spacer for Temple Altar & Boxes Visual */}
          <div className="hidden lg:col-span-6 lg:block" />

          {/* Right Editorial Hero Thesis */}
          <div className="lg:col-span-6">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-3.5 rounded-full border border-gold/40 bg-maroon-deep/75 p-1.5 pr-5 backdrop-blur-sm"
            >
              <div className="relative aspect-[4/5] w-11 shrink-0 overflow-hidden rounded-[50%] border border-gold-bright">
                <Image
                  src="/images/sant-balumama-portrait.webp"
                  alt="Shri Sadguru Balumama Maharaj"
                  width={96}
                  height={120}
                  loading="eager"
                  className="h-full w-full scale-[1.12] object-cover"
                />
              </div>
              <div className="leading-tight">
                <p className="font-marathi text-sm font-medium text-gold-bright sm:text-base">
                  {BRAND.invocationTop}
                </p>
                <p className="text-[11px] tracking-wider text-champagne/80 uppercase">
                  Gajargaon · Ajara · Kolhapur
                </p>
              </div>
            </div>

            <h1
              data-hero-stagger
              className="mt-6 font-display text-5xl leading-[1.02] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.25rem] text-balance-heading"
            >
              {mode === "mr" ? (
                <span className="font-marathi-bold block text-4xl leading-[1.18] sm:text-6xl">
                  शुद्ध भक्ती, दैवी सुगंध — बाळूमामा अगरबत्ती
                </span>
              ) : (
                <>
                  Pure Devotion,{" "}
                  <span className="italic text-gold-bright">
                    Divine Fragrance
                  </span>
                </>
              )}
            </h1>

            <p
              data-hero-stagger
              className="mt-3 font-marathi text-2xl leading-snug text-gold-bright sm:text-3xl"
            >
              {BRAND.devotionalSloganMr}
            </p>

            <p
              data-hero-stagger
              className="mt-4 max-w-xl text-sm leading-relaxed text-champagne/90 sm:text-base text-pretty-body"
            >
              {mode === "en"
                ? "Handcrafted traditional, floral, and Ayurvedic incense sticks crafted with natural resins, sandalwood, and fresh temple florals. Available in retail packs & factory-direct wholesale cartons."
                : `${BRAND.wholesaleBadgeMr} ${BRAND.headlineBannerMr} Craftsmanship from Gajargaon, Tal. Ajara, Dist. Kolhapur.`}
            </p>

            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#catalog"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-ink shadow-lg transition-transform hover:bg-gold-bright active:scale-[0.96]"
              >
                <span>
                  {mode === "mr"
                    ? "सर्व १५ प्रकार पहा"
                    : "Explore All 15 Fragrances"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-gold-bright/55 bg-maroon-deep/65 px-6 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-maroon active:scale-[0.96]"
              >
                <span className="font-marathi">होलसेल ऑर्डर यादी</span>
                <span className="text-gold-bright">• Wholesale</span>
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Scroll Cue */}
        <a
          href="#collections"
          aria-label="Scroll to Sacred Collections"
          className="absolute right-6 bottom-6 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-maroon-deep/70 text-gold-bright backdrop-blur-sm transition-transform hover:translate-y-0.5 lg:flex"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </section>

      {/* 2. SEAMLESS BOTANICAL FRAGRANCE MARQUEE */}
      <div
        aria-label="Signature Fragrances"
        className="overflow-hidden border-y border-sandstone bg-cream-soft py-3.5"
      >
        <div className="animate-marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_SCENTS, ...MARQUEE_SCENTS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-8 text-sm font-medium text-maroon"
            >
              <span className="font-marathi text-base">{label}</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-gold-dark"
              />
            </span>
          ))}
        </div>
      </div>

      {/* 3. SHOP BY SACRED COLLECTION (Nirmalaya Warm Cream Band) */}
      <section id="collections" className="scroll-mt-28 bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              data-motion-text="words"
              className="font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl text-balance-heading"
            >
              Shop by Sacred Collection
            </h2>
            <p className="mt-2 font-marathi text-xl text-maroon">
              पूजा, ध्यान व व्यवसायासाठी खास सुगंधी विभाग
            </p>
          </div>

          <div
            data-reveal-group
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                href={col.href}
                onClick={(e) => {
                  if (col.filterValue !== "all") {
                    e.preventDefault();
                    setActiveCategory(col.filterValue);
                    document
                      .getElementById("catalog")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                data-reveal-item
                className="group flex flex-col transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div
                  data-image-reveal
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_12px_32px_rgba(36,20,16,0.09)] editorial-image-outline"
                >
                  <Image
                    src={col.image}
                    alt={`${col.titleEn} — ${col.titleMr}`}
                    width={600}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-semibold text-maroon shadow-sm">
                    {mode === "mr" ? col.tagMr : col.tagEn}
                  </span>
                </div>

                <div className="pt-4">
                  <p className="font-marathi text-base font-medium text-maroon">
                    {col.titleMr}
                  </p>
                  <h3 className="font-display text-2xl leading-tight text-ink">
                    {col.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {col.descEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Category Pills matching Nirmalaya strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              { label: "All 15 Varieties (सर्व १५ प्रकार)", val: "all" as const },
              {
                label: "Signature Boxes (८ बॉक्स पॅक)",
                val: "signature-box" as const,
              },
              {
                label: "Natural Pouches (५ झिपर पाऊच)",
                val: "natural-pouch" as const,
              },
              {
                label: "New 100g & Ladi (२ नवीन पॅक)",
                val: "value-pack" as const,
              },
            ].map((chip) => (
              <button
                key={chip.val}
                type="button"
                onClick={() => {
                  setActiveCategory(chip.val);
                  document
                    .getElementById("catalog")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="min-h-[42px] rounded-full border border-sandstone bg-cream-soft px-5 py-2 font-marathi text-sm font-medium text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-cream active:scale-[0.96]"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ROYAL MAROON FEATURED CATALOG (Inspired by Nirmalaya Burgundy Shelf) */}
      <section id="catalog" className="scroll-mt-28 bg-maroon py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-gold/25 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-marathi text-lg text-gold-bright">
                {BRAND.wholesaleShortMr} • थेट गजरगाव कारखान्यातून
              </p>
              <h2
                data-motion-text="words"
                className="mt-1 font-display text-4xl leading-tight tracking-tight text-cream sm:text-5xl text-balance-heading"
              >
                Sacred Classics & Wholesale Lineup
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter fragrance catalog"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: "all", label: "All (15)" },
                  { id: "signature-box", label: "Signature Boxes (8)" },
                  { id: "natural-pouch", label: "Natural Pouches (5)" },
                  { id: "value-pack", label: "100g & Ladi Packs (2)" },
                ] as const
              ).map((tab) => {
                const selected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[42px] rounded-full px-5 py-2 text-xs font-semibold transition-colors active:scale-[0.96] sm:text-sm ${
                      selected
                        ? "bg-gold text-ink shadow-md"
                        : "border border-gold/30 bg-maroon-deep/50 text-champagne hover:border-gold"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={catalogGridRef}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                variant="dark-surface"
              />
            ))}

            {activeCategory === "all" && (
              <article className="catalog-card flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/45 bg-maroon-deep p-5 text-cream shadow-[0_14px_34px_rgba(24,5,9,0.28)]">
                <div>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl editorial-image-outline-dark">
                    <Image
                      src="/images/banner-silver-value-packs.webp"
                      alt="Complete 15-Variety Wholesale Master Assortment Pack"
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
                    Mix Boxes, Pouches, 100g Silver Packs & Ladi Strips in one starter wholesale shipment directly from Gajargaon, Ajara.
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/wholesale/"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-gold px-4 py-2 text-xs font-bold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>View Wholesale Rate Tiers</span>
                  </Link>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 5. ATMOSPHERIC FESTIVE & WHOLESALE BANNER + SCROLL-SCRUBBED PLEDGE */}
      <section
        data-parallax-section
        className="relative overflow-hidden bg-maroon-deep py-24 text-cream sm:py-32"
      >
        <div
          data-parallax-layer
          data-speed="0.1"
          className="absolute inset-0 -top-[8%] h-[116%] w-full"
        >
          <Image
            src="/images/banner-festive-wholesale.webp"
            alt="Balumama Agarbatti festive gift chest with sandalwood logs, loban resin, and glowing diyas"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#24070E]/95 via-[#24070E]/75 to-[#24070E]/35"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl leading-[1.06] tracking-tight text-cream sm:text-5xl lg:text-6xl text-balance-heading">
              Fragrances That Turn Rituals Into{" "}
              <span className="italic text-gold-bright">Blessings</span>
            </h2>

            <p
              data-scrub-words
              className="mt-6 font-marathi text-2xl leading-relaxed text-champagne sm:text-3xl"
            >
              घरातील वातावरण पवित्र व भक्तिमय करण्यासाठी बाळूमामा अगरबत्ती नक्कीच निवडा — पूजा, ध्यान, घरगुती व व्यावसायिक वापरासाठी उत्तम पर्याय.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/wholesale/"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
              >
                <span>Bulk & Mandir Supply Rates</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#wholesale-inquiry"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-champagne/40 bg-maroon-deep/65 px-6 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-maroon active:scale-[0.96]"
              >
                <span className="font-marathi">वितरक चौकशी करा</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 5-POUCH COLLECTION SHOWCASE */}
      <PouchExplorerSection />

      {/* 6B. NEW 100G SILVER PACKING (₹80 MRP) & RETAIL HANGING LADI STRIPS */}
      <NewPackingShowcaseSection />

      {/* 7. SCROLL-DRIVEN 4-STAGE CRAFT JOURNEY */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-marathi text-lg font-medium text-maroon">
              सह्याद्रीच्या कुशीतून देवघरापर्यंतचा पवित्र प्रवास
            </p>
            <h2
              data-motion-text="words"
              className="mt-1 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl text-balance-heading"
            >
              From Sacred Botanicals to Your Home Shrine
            </h2>
          </div>

          <div
            data-image-reveal
            className="mt-10 overflow-hidden rounded-3xl border border-sandstone bg-cream-soft shadow-[0_14px_36px_rgba(36,20,16,0.07)] editorial-image-outline"
          >
            <Image
              src="/images/craft-journey-panorama.webp"
              alt="Four-stage illustrated story showing flower harvesting, mortar botanical grinding, hand rolling agarbatti, and home puja devotion"
              width={1600}
              height={698}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Scroll Progress Connected 4-Step Timeline */}
          <div data-craft-timeline className="relative mt-10 pt-6">
            <div
              aria-hidden="true"
              className="absolute top-2.5 right-0 left-0 hidden h-[2px] bg-sandstone lg:block"
            >
              <div
                data-craft-progress
                className="h-full w-full origin-left bg-maroon"
              />
            </div>

            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BRAND.craftSteps.map((s) => (
                <li
                  key={s.step}
                  className="relative rounded-2xl border border-sandstone bg-cream-soft/70 p-5"
                >
                  <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-full bg-maroon text-xs font-bold text-gold-bright">
                    {s.step}
                  </span>
                  <p className="mt-3 font-marathi text-base font-medium text-maroon">
                    {s.titleMr}
                  </p>
                  <h3 className="font-display text-2xl leading-snug text-ink">
                    {s.titleEn}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {mode === "mr" ? s.descMr : s.descEn}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM REELS & DEVOTIONAL MOMENTS */}
      <InstagramReelsSection />

      {/* 9. ARTISAN HERITAGE & QUALITY PILLARS */}
      <section className="bg-cream-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div
                data-image-reveal
                className="overflow-hidden rounded-3xl bg-cream p-2.5 shadow-[0_18px_46px_rgba(36,20,16,0.09)]"
              >
                <div className="overflow-hidden rounded-2xl editorial-image-outline">
                  <Image
                    src="/images/artisan-craft-kolhapur.webp"
                    alt="Maharashtrian women artisans hand-rolling incense sticks with dried rose petals, marigold and sandalwood powder in Ajara, Kolhapur"
                    width={1200}
                    height={896}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6" data-reveal="fade-up">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-maroon uppercase">
                <MapPin className="h-4 w-4 text-gold-dark" />
                <span>Gajargaon · Taluka Ajara · District Kolhapur</span>
              </div>

              <h2 className="mt-2 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl text-balance-heading">
                Rooted in Ajara&apos;s Rural Craft & Temple Devotion
              </h2>

              <p className="mt-4 font-marathi text-lg leading-relaxed text-maroon">
                सौ. सुरेखा अशोक पाटील आणि श्री. अशोक बाबुराव पाटील यांच्या मार्गदर्शनाखाली गजरगाव (ता. आजरा) येथे तयार होणाऱ्या बाळूमामा अगरबत्ती शुद्धता आणि मनमोहक सुगंधाचे प्रतीक आहेत.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted text-pretty-body">
                Every batch is curated with respect for Maharashtrian puja traditions—combining natural floral petals, pure resin, and fine sandalwood masala to serve families, village mandirs, and wholesale merchants alike.
              </p>

              {/* 4 Authentic Marathi Pillars from Real Banner */}
              <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                {BRAND.corePillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-sandstone bg-cream p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-maroon" />
                      <h3 className="font-marathi text-base font-semibold text-maroon">
                        {pillar.titleMr}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-ink">
                      {pillar.titleEn}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {mode === "mr" ? pillar.descMr : pillar.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. ROYAL MAROON 6-PILLAR PURITY GUARANTEE (Open Medallion Grid inspired by Nirmalaya) */}
      <section className="bg-maroon py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              data-motion-text="words"
              className="font-display text-4xl leading-tight tracking-tight text-cream sm:text-5xl"
            >
              The Balumama Purity Promise
            </h2>
            <p className="mt-2 font-marathi text-xl text-gold-bright">
              {BRAND.purityStripEn}
            </p>
          </div>

          <div
            data-reveal-group
            className="mt-14 grid gap-x-10 gap-y-12 border-t border-gold/20 pt-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {BRAND.trustGrid.map((item) => {
              const Icon = TRUST_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  data-reveal-item
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-maroon-deep/70 p-1 shadow-[0_8px_24px_rgba(24,4,8,0.3)]">
                    <div className="flex h-full w-full items-center justify-center rounded-full border border-gold/25 text-gold-bright">
                      <Icon className="h-6 w-6 stroke-[1.65]" />
                    </div>
                  </div>
                  <p className="mt-4 font-marathi text-lg font-medium text-gold-bright">
                    {item.titleMr}
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl text-cream">
                    {item.titleEn}
                  </h3>
                  <p className="mt-2 max-w-[28ch] text-xs leading-relaxed text-champagne/80">
                    {item.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <FaqAccordion items={FAQS.slice(0, 5)} compact />

      {/* 12. DIRECT WHOLESALE INQUIRY & HERITAGE PLAQUE */}
      <WholesaleInquirySection />
    </>
  );
}
