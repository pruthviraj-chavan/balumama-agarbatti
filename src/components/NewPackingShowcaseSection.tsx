"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  PackageCheck,
  Plus,
  ArrowRight,
  Camera,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawerProvider";

type PackingTab = "silver-100g" | "ladi-strips";

const SILVER_VIEWS = [
  {
    id: "studio",
    labelEn: "Studio Edition",
    labelMr: "प्रीमियम स्टुडिओ",
    src: "/images/banner-silver-value-packs.webp",
    alt: "Balumama Agarbatti 100g Silver Value Pack studio photograph showing Gulab, Loban, Kasturi, Chandan & Mogra beside brass diyas",
  },
  {
    id: "real-lineup",
    labelEn: "Actual Packing Photo",
    labelMr: "प्रत्यक्ष पॅकिंग फोटो",
    src: "/images/real-silver-packing.webp",
    alt: "Actual factory photo of Balumama Agarbatti clear-window 100g MRP ₹80 silver packs in Gulab, Loban, Kasturi, Chandan and Mogra",
  },
  {
    id: "real-banner",
    labelEn: "Launch Notice",
    labelMr: "नवीन पॅक जाहिरात",
    src: "/images/real-silver-packing-poster.webp",
    alt: "Now Available in New Packing — Actual Packing Real Photo banner for Balumama Agarbatti 100g series",
  },
] as const;

const LADI_VIEWS = [
  {
    id: "studio-display",
    labelEn: "Showroom Display",
    labelMr: "शोरूम लडी डिस्प्ले",
    src: "/images/banner-retail-ladi-strips.webp",
    alt: "Balumama Agarbatti hanging 6-sachet retail ladi strips displayed on brass hooks beside fresh mogra, champa and lavender blooms",
  },
  {
    id: "real-single",
    labelEn: "Single-Scent Ladi Photo",
    labelMr: "सिंगल सुगंध लडी",
    src: "/images/real-ladi-single-strips.webp",
    alt: "Actual factory hanging strips for Mogra, Gulab and Chandan 6-pouch ladi sheets",
  },
  {
    id: "real-assorted",
    labelEn: "6-in-1 Assorted Ladi Photo",
    labelMr: "६-सुगंध मिक्स लडी",
    src: "/images/real-ladi-mixed-strips.webp",
    alt: "Actual 6-in-1 assorted floral ladi strip combining Mogra, Chandan, Lavender, Champa, Kevda and Gulab",
  },
] as const;

const SILVER_SCENTS = [
  { nameEn: "Gulab", nameMr: "गुलाब", noteEn: "Damask Rose Floral" },
  { nameEn: "Loban", nameMr: "लोबान", noteEn: "Purifying Temple Resin" },
  { nameEn: "Kasturi", nameMr: "कस्तुरी", noteEn: "Regal Botanical Musk" },
  { nameEn: "Chandan", nameMr: "चंदन", noteEn: "Mysore Sandalwood" },
  { nameEn: "Mogra", nameMr: "मोगरा", noteEn: "Evening Jasmine" },
];

const LADI_MIXED_SCENTS = [
  { nameEn: "Mogra", nameMr: "मोगरा", href: "/products/mogra-agarbatti/" },
  { nameEn: "Chandan", nameMr: "चंदन", href: "/products/chandan-agarbatti/" },
  { nameEn: "Lavender", nameMr: "लॅव्हेन्डर", href: "/products/lavender-agarbatti/" },
  { nameEn: "Champa", nameMr: "चंपा", href: "/products/champa-agarbatti/" },
  { nameEn: "Kevda", nameMr: "केवडा", href: "/products/kevda-agarbatti/" },
  { nameEn: "Gulab", nameMr: "गुलाब", href: "/products/gulab-agarbatti/" },
];

export function NewPackingShowcaseSection() {
  const { mode } = useLanguage();
  const { addItem } = useQuoteDrawer();
  const [activeTab, setActiveTab] = useState<PackingTab>("silver-100g");
  const [silverViewIdx, setSilverViewIdx] = useState(0);
  const [ladiViewIdx, setLadiViewIdx] = useState(0);

  const activeSilver = SILVER_VIEWS[silverViewIdx];
  const activeLadi = LADI_VIEWS[ladiViewIdx];

  const currentMedia = activeTab === "silver-100g" ? activeSilver : activeLadi;
  const viewList = activeTab === "silver-100g" ? SILVER_VIEWS : LADI_VIEWS;
  const currentIdx = activeTab === "silver-100g" ? silverViewIdx : ladiViewIdx;
  const setViewIdx =
    activeTab === "silver-100g" ? setSilverViewIdx : setLadiViewIdx;

  return (
    <section
      id="new-packing"
      className="scroll-mt-28 border-t border-sandstone bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-sandstone pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-marathi text-lg font-medium text-maroon">
              नवीन आकर्षक पॅकिंग • १०० ग्रॅम सिल्व्हर पॅक (MRP ₹८०) आणि होलसेल लडी
            </p>
            <h2
              data-motion-text="words"
              className="mt-1 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl text-balance-heading"
            >
              New Value Packing & Hanging Strip Lineup
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {mode === "mr"
                ? "स्टुडिओ व्हिज्युअल्ससोबत प्रत्यक्ष कारखान्यातील नवीन पॅकिंगचे फोटो पहा — किरकोळ व होलसेल ग्राहकांच्या मागणीनुसार खास पॅकिंग."
                : "Inspect both our studio visuals and unretouched factory photos for the newly launched 100g Clear-Silver Packs (MRP ₹80) and 6-Sachet Hanging Ladi Strips."}
            </p>
          </div>

          {/* Format Switcher Tabs */}
          <div
            role="tablist"
            aria-label="New packaging formats"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "silver-100g"}
              onClick={() => setActiveTab("silver-100g")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors active:scale-[0.96] sm:text-sm ${
                activeTab === "silver-100g"
                  ? "bg-maroon text-cream shadow-sm"
                  : "border border-sandstone bg-cream-soft text-ink hover:border-maroon"
              }`}
            >
              <PackageCheck className="h-4 w-4 text-gold-bright" />
              <span>100g Silver Pack (₹80)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ladi-strips"}
              onClick={() => setActiveTab("ladi-strips")}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors active:scale-[0.96] sm:text-sm ${
                activeTab === "ladi-strips"
                  ? "bg-maroon text-cream shadow-sm"
                  : "border border-sandstone bg-cream-soft text-ink hover:border-maroon"
              }`}
            >
              <Layers className="h-4 w-4 text-gold-bright" />
              <span>Hanging Ladi Strips (लडी पॅक)</span>
            </button>
          </div>
        </div>

        {/* Main Asymmetric Showcase Grid */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Stage + Real/Studio Thumbnail Switcher */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-sandstone bg-cream-soft p-3 shadow-[0_18px_46px_rgba(36,20,16,0.08)]">
              <div
                data-image-reveal
                className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-cream editorial-image-outline"
              >
                <Image
                  key={currentMedia.src}
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  width={1600}
                  height={1000}
                  className="h-full w-full object-cover object-center transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-maroon-deep/90 px-3.5 py-1 text-xs font-semibold text-gold-bright backdrop-blur-sm">
                  <Camera className="h-3.5 w-3.5" />
                  <span>
                    {mode === "mr" ? currentMedia.labelMr : currentMedia.labelEn}
                  </span>
                </span>
              </div>

              {/* 3-Thumbnail Click Strip Showing Both Studio & Authentic Factory Photos */}
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {viewList.map((item, idx) => {
                  const selected = idx === currentIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setViewIdx(idx)}
                      className={`group overflow-hidden rounded-xl border text-left transition-all ${
                        selected
                          ? "border-maroon ring-2 ring-maroon/25"
                          : "border-sandstone bg-cream hover:border-maroon/50"
                      }`}
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src={item.src}
                          alt={item.labelEn}
                          width={400}
                          height={225}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="truncate px-2.5 py-1.5 text-[11px] font-semibold text-ink">
                        {mode === "mr" ? item.labelMr : item.labelEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Detailed Spec & Quick Quote Panel */}
          <div className="lg:col-span-5" data-reveal="fade-up">
            {activeTab === "silver-100g" ? (
              <div className="rounded-3xl border border-sandstone bg-cream-soft p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold text-gold-bright">
                  <span>WT: 100grm • MRP: ₹80/-</span>
                </div>

                <p className="mt-4 font-marathi text-xl font-medium text-maroon">
                  नवीन १०० ग्रॅम सिल्व्हर-बॅक पॅकिंग
                </p>
                <h3 className="mt-1 font-display text-3xl leading-tight text-ink">
                  Crystal-Clear 100g Value Series
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Customers can directly inspect the uniform thickness and rich botanical masala coating inside each sealed silver-backed pouch before buying. Printed with authentic Gajargaon, Ajara hallmark (M: 8007274802 • MRP ₹80/-).
                </p>

                <div className="mt-5 space-y-2">
                  <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                    5 Fast-Moving Fragrances Ready
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SILVER_SCENTS.map((s) => (
                      <div
                        key={s.nameEn}
                        className="flex items-center justify-between rounded-xl border border-sandstone bg-cream px-3 py-2 text-xs"
                      >
                        <span className="font-semibold text-ink">
                          {s.nameEn}
                        </span>
                        <span className="font-marathi text-maroon">
                          {s.nameMr}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-sandstone pt-4 text-xs text-ink-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-maroon" />
                    <span>100g generous daily household weight per pouch</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-maroon" />
                    <span>Heavy-duty silver foil moisture barrier</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => addItem("silver-value-pack-100g", 2)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-maroon px-4 py-2.5 text-xs font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
                  >
                    <Plus className="h-4 w-4 text-gold-bright" />
                    <span>Add 100g Bundle to Quote</span>
                  </button>
                  <Link
                    href="/products/silver-value-pack-100g/"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-maroon/30 bg-cream px-4 py-2.5 text-xs font-semibold text-maroon hover:bg-maroon hover:text-cream"
                  >
                    <span>Specs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-sandstone bg-cream-soft p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold text-gold-bright">
                  <span>6 Pouches / Hanging Strip • Single & Assorted</span>
                </div>

                <p className="mt-4 font-marathi text-xl font-medium text-maroon">
                  किरणा व पूजा दुकानांसाठी आकर्षक लडी पॅकिंग
                </p>
                <h3 className="mt-1 font-display text-3xl leading-tight text-ink">
                  Hanging Retail Ladi Strip Series
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Engineered for high visibility on shopfront hooks across Kolhapur &amp; Maharashtra. Choose single-scent sheets (Mogra, Gulab, Chandan) or our vibrant 6-in-1 assorted strip introducing <strong className="font-semibold text-ink">Lavender</strong> and <strong className="font-semibold text-ink">Champa</strong>.
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                    6 Scents in Every Assorted Strip (Explore Detail Pages)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {LADI_MIXED_SCENTS.map((item) => (
                      <Link
                        key={item.nameEn}
                        href={item.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-sandstone bg-cream px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
                      >
                        <Sparkles className="h-3 w-3 text-gold-dark" />
                        <span>{item.nameEn}</span>
                        <span className="font-marathi text-maroon">
                          ({item.nameMr})
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => addItem("wholesale-ladi-strips", 2)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-maroon px-4 py-2.5 text-xs font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
                  >
                    <Plus className="h-4 w-4 text-gold-bright" />
                    <span>Add Ladi Bundle to Quote</span>
                  </button>
                  <Link
                    href="/products/wholesale-ladi-strips/"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-maroon/30 bg-cream px-4 py-2.5 text-xs font-semibold text-maroon hover:bg-maroon hover:text-cream"
                  >
                    <span>Specs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
