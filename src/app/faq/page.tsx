import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { FAQS } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) — Wholesale, Quality & Dispatch",
  description:
    "Answers to common questions about Balumama Agarbatti minimum wholesale order quantities, natural ingredients, burn duration, pouch vs box formats, and dispatch across Kolhapur and India.",
  alternates: {
    canonical: "/faq/",
  },
};

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-sandstone bg-maroon-deep py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="font-marathi text-lg text-gold-bright">
            {BRAND.invocationTop}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight text-cream sm:text-5xl">
            Wholesale, Craft & Dispatch Guide
          </h1>
          <p className="mt-3 max-w-2xl font-marathi text-base leading-relaxed text-champagne/85">
            ग्राहक, किरणा दुकानदार, मंदिर ट्रस्ट आणि तालुका वितरकांच्या सर्व प्रश्नांची सविस्तर उत्तरे येथे वाचा.
          </p>
        </div>
      </section>

      <FaqAccordion items={FAQS} />

      <section className="border-t border-sandstone bg-cream-soft py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-marathi text-lg font-medium text-maroon">
              अजून काही शंका किंवा थेट होलसेल ऑर्डर आहे का?
            </p>
            <h2 className="font-display text-3xl text-ink">
              Speak Directly with Our Ajara Office
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
            >
              <MessageCircle className="h-4 w-4 text-gold-bright" />
              <span>WhatsApp Now</span>
            </a>
            <a
              href={`tel:+91${BRAND.phones[0].raw}`}
              className="tabular-nums inline-flex min-h-[44px] items-center gap-2 rounded-full border border-maroon/25 bg-cream px-5 py-2.5 text-sm font-semibold text-maroon hover:bg-maroon hover:text-cream"
            >
              <Phone className="h-4 w-4" />
              <span>+91 80072 74802</span>
            </a>
            <Link
              href="/wholesale/"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-semibold text-ink hover:text-maroon"
            >
              <span>Wholesale Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
