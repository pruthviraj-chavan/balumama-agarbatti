"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, ShoppingBag, Menu, X, MapPin } from "lucide-react";
import { BRAND } from "@/data/brand";
import { BrandMark } from "@/components/BrandMark";
import { useLanguage, type LangMode } from "@/components/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawerProvider";

const LANG_OPTIONS: { value: LangMode; label: string }[] = [
  { value: "bilingual", label: "EN + मराठी" },
  { value: "mr", label: "मराठी" },
  { value: "en", label: "English" },
];

export function SiteHeader() {
  const { mode, setMode } = useLanguage();
  const { totalCartons, openDrawer } = useQuoteDrawer();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Sacred & Wholesale Announcement Bar */}
      <div className="bg-maroon-deep text-champagne">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="font-marathi text-gold-bright">
              {BRAND.invocationTop}
            </span>
            <span className="hidden text-champagne/40 sm:inline">|</span>
            <span className="hidden font-medium text-champagne sm:inline">
              {mode === "en"
                ? "Wholesale & Bulk Temple Dispatch Available"
                : BRAND.wholesaleShortMr}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-champagne/85 md:flex">
              <MapPin className="h-3.5 w-3.5 text-gold-bright" />
              <span>{BRAND.address.mrShort}</span>
            </span>
            <a
              href={`tel:+91${BRAND.phones[0].raw}`}
              className="tabular-nums inline-flex items-center gap-1.5 font-semibold text-gold-bright transition-colors hover:text-cream"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>+91 80072 74802</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-sandstone/90 bg-cream/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-3 rounded-lg pr-2 transition-opacity hover:opacity-90"
          >
            <BrandMark className="h-10 w-10 shrink-0" />
            <div className="leading-none">
              <span className="block font-marathi-bold text-lg tracking-wide text-maroon sm:text-xl">
                {BRAND.nameMr}
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold tracking-[0.18em] text-ink-muted uppercase">
                {BRAND.nameEn}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 text-sm font-medium text-ink lg:flex">
            <Link
              href="/products/"
              className="py-2 transition-colors hover:text-maroon"
            >
              {mode === "mr" ? "सर्व उत्पादने" : "Fragrances"}
            </Link>
            <Link
              href="/wholesale/"
              className="py-2 transition-colors hover:text-maroon"
            >
              {mode === "mr" ? "होलसेल ऑर्डर" : "Wholesale"}
            </Link>
            <Link
              href="/about/"
              className="py-2 transition-colors hover:text-maroon"
            >
              {mode === "mr" ? "आमची ओळख" : "Heritage & Craft"}
            </Link>
            <Link
              href="/#instagram-reels"
              className="py-2 transition-colors hover:text-maroon"
            >
              {mode === "mr" ? "रील्स व व्हिडिओ" : "Reels"}
            </Link>
            <Link
              href="/faq/"
              className="py-2 transition-colors hover:text-maroon"
            >
              {mode === "mr" ? "प्रश्न-उत्तरे" : "FAQ"}
            </Link>
            <Link
              href="/#wholesale-inquiry"
              className="py-2 transition-colors hover:text-maroon"
            >
              {mode === "mr" ? "संपर्क" : "Contact"}
            </Link>
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2.5">
            {/* Bilingual Script Switcher */}
            <div
              role="group"
              aria-label="Language focus toggle"
              className="hidden items-center rounded-full border border-sandstone bg-cream-soft p-1 sm:flex"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = mode === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setMode(opt.value)}
                    className={`min-h-[32px] rounded-full px-3 text-xs font-semibold transition-colors active:scale-[0.96] ${
                      active
                        ? "bg-maroon text-cream"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Wholesale Quote Basket Trigger */}
            <button
              type="button"
              onClick={openDrawer}
              className="relative inline-flex min-h-[42px] items-center gap-2 rounded-full bg-maroon px-4 py-2 text-xs font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96] sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4 text-gold-bright" />
              <span className="hidden sm:inline">
                {mode === "mr" ? "होलसेल यादी" : "Wholesale Quote"}
              </span>
              <span className="tabular-nums flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-[11px] font-bold text-ink">
                {totalCartons}
              </span>
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-sandstone bg-cream-soft text-ink transition-transform active:scale-[0.96] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileOpen && (
          <div className="border-t border-sandstone bg-cream px-4 py-4 lg:hidden">
            <div className="mb-3 flex items-center gap-2">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setMode(opt.value)}
                  className={`min-h-[38px] flex-1 rounded-full border text-xs font-semibold transition-colors ${
                    mode === opt.value
                      ? "border-maroon bg-maroon text-cream"
                      : "border-sandstone bg-cream-soft text-ink"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col divide-y divide-sandstone/70 text-sm font-medium">
              <Link
                href="/products/"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                Fragrances & Packs — सर्व सुगंध
              </Link>
              <Link
                href="/wholesale/"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                Wholesale Orders — होलसेल विक्री
              </Link>
              <Link
                href="/about/"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                Our Gajargaon Craft — आमची ओळख
              </Link>
              <Link
                href="/#instagram-reels"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                Instagram Reels — @balumama_agarbatti
              </Link>
              <Link
                href="/#wholesale-inquiry"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                Contact & Location — गजरगाव, आजरा
              </Link>
              <Link
                href="/faq/"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                FAQs — नेहमी विचारले जाणारे प्रश्न
              </Link>
              <Link
                href="/privacy/"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-ink hover:text-maroon"
              >
                Privacy Policy — गोपनीयता धोरण
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
