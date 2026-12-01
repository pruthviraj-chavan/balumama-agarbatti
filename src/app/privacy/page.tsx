import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Phone, MapPin, ArrowLeft } from "lucide-react";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy & Wholesale Terms",
  description:
    "Privacy Policy, WhatsApp inquiry transparency, and wholesale dispatch policy for Balumama Agarbatti (बाळूमामा अगरबत्ती), Gajargaon, Ajara, Kolhapur.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Homepage</span>
        </Link>

        <div className="mt-6 border-b border-sandstone pb-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-maroon uppercase">
            <ShieldCheck className="h-4 w-4 text-gold-dark" />
            <span>Transparency & Trust • गोपनीयता धोरण</span>
          </div>
          <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Privacy Policy & Inquiry Terms
          </h1>
          <p className="mt-2 font-marathi text-lg text-maroon">
            बाळूमामा अगरबत्ती (गजरगाव, ता. आजरा, जि. कोल्हापूर) — ग्राहक माहिती सुरक्षा व होलसेल नियम
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Effective Date: December 2026 · Static Catalog Website
          </p>
        </div>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-ink">
          {/* Marathi Quick Summary */}
          <section className="rounded-2xl border border-sandstone bg-cream-soft p-6">
            <h2 className="font-marathi text-2xl font-medium text-maroon">
              थोडक्यात गोपनीयता व ग्राहक सुरक्षा हमी
            </h2>
            <p className="mt-2 font-marathi text-base leading-relaxed text-ink/90">
              ही वेबसाइट पूर्णपणे स्टॅटिक माहिती व उत्पादनांच्या कॅटलॉगसाठी बनवली आहे. येथे तुमचा कोणताही बँक तपशील, पासवर्ड किंवा वैयक्तिक डेटा कोणत्याही सर्व्हरवर साठवला जात नाही. तुम्ही होलसेल कोटेशन फॉर्म किंवा बास्केटमधून पाठवलेली माहिती केवळ तुमच्या स्वतःच्या WhatsApp संदेशाद्वारे थेट आमच्या अधिकृत क्रमांकावर (+91 80072 74802) पाठवली जाते.
            </p>
          </section>

          <section className="max-w-[68ch] space-y-3">
            <h2 className="font-display text-3xl text-ink">
              1. Static Website & Zero Hidden Data Storage
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              This website for <strong>{BRAND.nameEn} ({BRAND.nameMr})</strong> operates as a static informational and wholesale showcase site. We do not run user accounts, payment gateways, or backend databases on this domain, and we do not sell, rent, or trade visitor details with third-party data brokers or ad networks.
            </p>
          </section>

          <section className="max-w-[68ch] space-y-3">
            <h2 className="font-display text-3xl text-ink">
              2. Wholesale Quote Basket & Browser State
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              Items added to your <strong>Wholesale Quote Basket</strong> (such as carton counts for Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi, Natural Loban, or Kasturi) stay strictly inside your browser&apos;s temporary memory while you browse. Nothing is transmitted until you explicitly click the WhatsApp Inquiry button or dial one of our official phone numbers.
            </p>
          </section>

          <section className="max-w-[68ch] space-y-3">
            <h2 className="font-display text-3xl text-ink">
              3. WhatsApp, Telephone & Instagram Links
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              When you choose to message us via WhatsApp (`wa.me/918007274802`) or open our video reels on Instagram (`@balumama_agarbatti`), you interact directly with those respective platforms under their own privacy policies. Any shop name, town, or phone number you include in a WhatsApp inquiry is used solely by our Gajargaon wholesale desk to reply with pricing, stock availability, and transport dispatch updates.
            </p>
          </section>

          <section className="max-w-[68ch] space-y-3">
            <h2 className="font-display text-3xl text-ink">
              4. Wholesale Order Dispatch & Packaging Policy
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              Wholesale pricing depends on product format (Signature Boxes vs. Natural Zipper Pouches) and total dozen/carton volume confirmed directly over phone or WhatsApp. All boxes and moisture-lock pouches are quality-checked prior to transport dispatch from Gajargaon, Taluka Ajara, Kolhapur.
            </p>
          </section>

          <section className="rounded-2xl border border-sandstone bg-cream-soft p-6">
            <h2 className="font-display text-2xl text-ink">
              5. Business Contact & Grievance Officer
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              For any privacy question, business verification, or wholesale inquiry, reach our proprietors directly:
            </p>
            <div className="mt-4 space-y-2 text-sm text-ink">
              <p className="font-marathi font-semibold text-maroon">
                {BRAND.proprietors[0].nameMr} ({BRAND.proprietors[0].nameEn}) &amp;{" "}
                {BRAND.proprietors[1].nameMr}
              </p>
              <p className="flex items-start gap-2 text-ink-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon" />
                <span>
                  {BRAND.address.mrFull} — {BRAND.address.enFull}
                </span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {BRAND.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:+91${p.raw}`}
                    className="tabular-nums inline-flex items-center gap-1.5 rounded-full border border-sandstone bg-cream px-3.5 py-1.5 text-xs font-semibold text-maroon hover:border-maroon"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{p.formatted}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
