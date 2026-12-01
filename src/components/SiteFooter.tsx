import React from "react";
import Link from "next/link";
import { Phone, MapPin, Instagram, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/catalog";
import { BrandMark } from "@/components/BrandMark";

export function SiteFooter() {
  return (
    <footer
      data-footer-parallax
      className="bg-maroon-deep text-champagne"
    >
      <div className="border-b border-gold/20 bg-maroon px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="font-marathi text-base text-gold-bright">
            {BRAND.invocationsLine}
          </p>
          <p className="text-xs tracking-wider text-champagne/80 uppercase">
            {BRAND.specialtyEn}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandMark className="h-11 w-11 shrink-0" />
              <div>
                <p className="font-marathi-bold text-2xl text-gold-bright">
                  {BRAND.nameMr}
                </p>
                <p className="text-xs font-semibold tracking-[0.2em] text-champagne/80 uppercase">
                  {BRAND.nameEn}
                </p>
              </div>
            </div>

            <p className="mt-4 font-marathi text-base leading-relaxed text-champagne">
              {BRAND.taglineMr} — {BRAND.wholesaleBadgeMr}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-champagne/80">
              {BRAND.taglineEn}. Handcrafted natural, floral, and Ayurvedic incense sticks supplied wholesale and retail from Gajargaon, Ajara, Kolhapur.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BRAND.instagram.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-gold/35 bg-maroon px-4 py-2 text-xs font-semibold text-gold-bright transition-colors hover:bg-maroon-muted"
              >
                <Instagram className="h-4 w-4" />
                <span>{BRAND.instagram.handle}</span>
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-ink transition-transform hover:bg-gold-bright active:scale-[0.96]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Wholesale</span>
              </a>
            </div>
          </div>

          {/* Signature Boxes */}
          <div className="lg:col-span-3">
            <h3 className="font-marathi text-lg font-medium text-gold-bright">
              बॉक्स पॅक मालिका • Boxes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-champagne/85">
              {PRODUCTS.filter((p) => p.category === "signature-box").map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}/`}
                    className="inline-flex items-baseline gap-2 transition-colors hover:text-gold-bright"
                  >
                    <span className="font-marathi">{p.nameMr}</span>
                    <span className="text-xs text-champagne/60">({p.nameEn})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Natural Pouches & New Packing */}
          <div className="lg:col-span-2">
            <h3 className="font-marathi text-lg font-medium text-gold-bright">
              पाऊच व व्हॅल्यू पॅक • Packs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-champagne/85">
              {PRODUCTS.filter(
                (p) =>
                  p.category === "natural-pouch" || p.category === "value-pack"
              ).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}/`}
                    className="inline-flex items-baseline gap-1.5 transition-colors hover:text-gold-bright"
                  >
                    <span className="font-marathi">
                      {p.nameMr.replace(" पाऊच", "")}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/wholesale/"
                  className="font-semibold text-gold-bright underline underline-offset-4 hover:text-cream"
                >
                  Wholesale Rates →
                </Link>
              </li>
              <li>
                <Link
                  href="/about/"
                  className="transition-colors hover:text-gold-bright"
                >
                  About Heritage
                </Link>
              </li>
              <li>
                <Link
                  href="/faq/"
                  className="transition-colors hover:text-gold-bright"
                >
                  FAQs • प्रश्न-उत्तरे
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="transition-colors hover:text-gold-bright"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified NAP & Proprietors */}
          <div className="lg:col-span-3">
            <h3 className="font-marathi text-lg font-medium text-gold-bright">
              संपर्क व पत्ता • Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-champagne/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <div>
                  <p className="font-marathi leading-relaxed">
                    {BRAND.address.mrFull}
                  </p>
                  <p className="mt-0.5 text-xs text-champagne/70">
                    {BRAND.address.enFull}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <div className="tabular-nums flex flex-col gap-1">
                  {BRAND.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={`tel:+91${phone.raw}`}
                      className="font-medium transition-colors hover:text-gold-bright"
                    >
                      {phone.formatted}
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-gold/20 bg-maroon/65 p-3 text-xs">
                <p className="font-semibold text-gold-bright">Proprietors / प्रोप्रायटर</p>
                <p className="mt-1 font-marathi text-champagne">
                  {BRAND.proprietors[0].nameMr} ({BRAND.proprietors[0].nameEn})
                </p>
                <p className="mt-0.5 font-marathi text-champagne/90">
                  {BRAND.proprietors[1].nameMr}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-xs text-champagne/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.nameEn} ({BRAND.nameMr}), Gajargaon, Ajara, Kolhapur.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/faq/" className="transition-colors hover:text-gold-bright">
              FAQ
            </Link>
            <Link href="/privacy/" className="transition-colors hover:text-gold-bright">
              Privacy Policy
            </Link>
            <span className="font-marathi text-champagne/85">
              {BRAND.devotionalSloganMr}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
