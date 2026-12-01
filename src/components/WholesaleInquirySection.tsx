"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, MapPin, MessageCircle, Check, Eye } from "lucide-react";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/catalog";

const WHOLESALE_SCENT_SLUGS = [
  "mogra-agarbatti",
  "chandan-agarbatti",
  "gulab-agarbatti",
  "kevda-agarbatti",
  "sugandhi-agarbatti",
  "promvedi-agarbatti",
  "natural-loban-pouch",
  "kasturi-premium-pouch",
];
const QUICK_SCENTS = PRODUCTS.filter((p) =>
  WHOLESALE_SCENT_SLUGS.includes(p.slug)
);
const ORDER_TIERS = [
  "Starter Retail Bundle (10–25 Dozen)",
  "Shop / Mandir Trust Stock (25–100 Dozen)",
  "Taluka / District Wholesale Distributorship",
];

export function WholesaleInquirySection() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "mogra-agarbatti",
    "chandan-agarbatti",
    "natural-loban-pouch",
  ]);
  const [tier, setTier] = useState(ORDER_TIERS[1]);
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [showOriginalBanner, setShowOriginalBanner] = useState(false);

  const toggleSlug = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenNames = PRODUCTS.filter((p) => selectedSlugs.includes(p.slug)).map(
      (p) => `${p.nameEn} (${p.nameMr})`
    );
    const msg = [
      "|| श्री सद् गुरु बाळूमामा प्रसन्न ||",
      "नमस्कार बाळूमामा अगरबत्ती (गजरगाव, आजरा),",
      "मला होलसेल दराची माहिती व कोटेशन हवे आहे:",
      "",
      `• Order Volume: ${tier}`,
      `• Fragrances: ${chosenNames.length ? chosenNames.join(", ") : "All Varieties"}`,
      businessName ? `• Shop / Trust: ${businessName}` : "",
      city ? `• City / District: ${city}` : "",
      phone ? `• Phone: ${phone}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="wholesale-inquiry" className="scroll-mt-28 bg-cream-soft py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Heritage Card & Verified Address */}
          <div className="lg:col-span-5" data-reveal="fade-up">
            <div className="overflow-hidden rounded-3xl border border-gold/40 bg-cream p-6 shadow-[0_18px_44px_rgba(36,20,16,0.08)] sm:p-8">
              <div className="flex items-center gap-4 border-b border-sandstone pb-5">
                <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-[50%] border-2 border-gold bg-maroon-deep shadow-md">
                  <Image
                    src="/images/sant-balumama-portrait.webp"
                    alt="Shri Sadguru Balumama Maharaj Portrait"
                    width={240}
                    height={300}
                    className="h-full w-full scale-[1.12] object-cover"
                  />
                </div>
                <div>
                  <p className="font-marathi text-sm font-medium text-maroon">
                    {BRAND.invocationTop}
                  </p>
                  <h2 className="font-marathi-bold text-3xl leading-tight text-maroon">
                    {BRAND.nameMr}
                  </h2>
                  <p className="text-xs font-semibold tracking-[0.2em] text-ink-muted uppercase">
                    {BRAND.nameEn}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gold-dark uppercase">
                    Proprietors • प्रोप्रायटर
                  </p>
                  <p className="mt-1 font-marathi text-base font-medium text-ink">
                    {BRAND.proprietors[0].nameMr} · {BRAND.proprietors[0].nameEn}
                  </p>
                  <p className="font-marathi text-sm text-ink-muted">
                    {BRAND.proprietors[1].nameMr} ({BRAND.proprietors[1].nameEn})
                  </p>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl bg-cream-soft p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                  <div>
                    <p className="font-marathi text-sm font-semibold text-ink">
                      {BRAND.address.mrFull}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {BRAND.address.enFull}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold tracking-wider text-gold-dark uppercase">
                    Direct Wholesale Desk • संपर्क क्रमांक
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    {BRAND.phones.map((p) => (
                      <a
                        key={p.raw}
                        href={`tel:+91${p.raw}`}
                        className="tabular-nums flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-sandstone bg-cream-soft px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-maroon hover:bg-maroon hover:text-cream"
                      >
                        <Phone className="h-3.5 w-3.5 text-maroon group-hover:text-cream" />
                        <span>{p.raw}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowOriginalBanner((v) => !v)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-maroon underline underline-offset-4 hover:text-maroon-deep"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>
                    {showOriginalBanner
                      ? "Hide Original Store Banner"
                      : "View Original Store Banner Photo"}
                  </span>
                </button>

                {showOriginalBanner && (
                  <div className="overflow-hidden rounded-xl border border-sandstone">
                    <Image
                      src="/images/real-banner-heritage.webp"
                      alt="Original Balumama Agarbatti wholesale store banner showing boxes and address"
                      width={960}
                      height={640}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Interactive Wholesale Quotation Builder */}
          <div className="lg:col-span-7" data-reveal="fade-up">
            <form
              onSubmit={handleSubmitWhatsApp}
              className="rounded-3xl bg-maroon p-6 text-cream shadow-[0_20px_50px_rgba(67,12,23,0.28)] sm:p-10"
            >
              <p className="font-marathi text-lg text-gold-bright">
                {BRAND.wholesaleBadgeMr}
              </p>
              <h2 className="mt-1 font-display text-4xl leading-tight tracking-tight text-cream sm:text-5xl text-balance-heading">
                Request Factory Wholesale Rates
              </h2>
              <p className="mt-2 text-sm text-champagne/85">
                Kirana stores, puja bhandars, temple committees, and regional distributors can select varieties below to send an instant WhatsApp wholesale inquiry.
              </p>

              {/* Select Varieties */}
              <div className="mt-6">
                <span className="block text-xs font-semibold tracking-wider text-gold-bright uppercase">
                  1. Select Fragrances — सुगंध निवडा
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {QUICK_SCENTS.map((scent) => {
                    const checked = selectedSlugs.includes(scent.slug);
                    return (
                      <button
                        key={scent.slug}
                        type="button"
                        onClick={() => toggleSlug(scent.slug)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors active:scale-[0.96] ${
                          checked
                            ? "border-gold-bright bg-gold text-ink"
                            : "border-champagne/25 bg-maroon-deep/60 text-champagne hover:border-gold/60"
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                        <span className="font-marathi">{scent.nameMr.replace(" अगरबत्ती", "").replace(" पाऊच", "")}</span>
                        <span className="opacity-75">
                          ({scent.nameEn.replace(" Agarbatti", "").replace(" Pouch", "").replace("Natural ", "")})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Order Volume */}
              <div className="mt-6">
                <label
                  htmlFor="wholesale-tier"
                  className="block text-xs font-semibold tracking-wider text-gold-bright uppercase"
                >
                  2. Order Scale — ऑर्डर प्रमाण
                </label>
                <select
                  id="wholesale-tier"
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-champagne/25 bg-maroon-deep px-4 py-3 text-sm text-cream"
                >
                  {ORDER_TIERS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact Fields */}
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="dealer-shop"
                    className="block text-xs font-medium text-champagne/85"
                  >
                    Shop / Trust Name
                  </label>
                  <input
                    id="dealer-shop"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Mahalaxmi Stores"
                    className="mt-1.5 w-full rounded-xl border border-champagne/25 bg-maroon-deep/75 px-3.5 py-2.5 text-sm text-cream placeholder:text-champagne/45"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dealer-city"
                    className="block text-xs font-medium text-champagne/85"
                  >
                    Town / City (शहर)
                  </label>
                  <input
                    id="dealer-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Kolhapur / Ajara"
                    className="mt-1.5 w-full rounded-xl border border-champagne/25 bg-maroon-deep/75 px-3.5 py-2.5 text-sm text-cream placeholder:text-champagne/45"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dealer-phone"
                    className="block text-xs font-medium text-champagne/85"
                  >
                    Mobile Number (मोबाईल)
                  </label>
                  <input
                    id="dealer-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="mt-1.5 w-full rounded-xl border border-champagne/25 bg-maroon-deep/75 px-3.5 py-2.5 text-sm text-cream placeholder:text-champagne/45"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Wholesale Inquiry on WhatsApp</span>
                </button>
                <a
                  href={`tel:+91${BRAND.phones[0].raw}`}
                  className="tabular-nums inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-gold-bright/50 px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-maroon-deep active:scale-[0.96]"
                >
                  <Phone className="h-4 w-4 text-gold-bright" />
                  <span>+91 80072 74802</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
