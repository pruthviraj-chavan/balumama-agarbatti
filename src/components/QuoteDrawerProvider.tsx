"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, MessageCircle, Phone, PackageCheck } from "lucide-react";
import { PRODUCTS, type AgarbattiProduct } from "@/data/catalog";
import { BRAND } from "@/data/brand";

export interface QuoteItem {
  slug: string;
  cartons: number;
}

interface QuoteDrawerContextValue {
  items: QuoteItem[];
  isOpen: boolean;
  totalCartons: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (slug: string, cartons?: number) => void;
  updateQty: (slug: string, delta: number) => void;
  removeItem: (slug: string) => void;
  clearAll: () => void;
}

const QuoteDrawerContext = createContext<QuoteDrawerContextValue | null>(null);

export function QuoteDrawerProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([
    { slug: "mogra-agarbatti", cartons: 2 },
    { slug: "natural-loban-pouch", cartons: 2 },
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");

  const addItem = (slug: string, cartons = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, cartons: i.cartons + cartons } : i
        );
      }
      return [...prev, { slug, cartons }];
    });
    setIsOpen(true);
  };

  const updateQty = (slug: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.slug === slug ? { ...i, cartons: i.cartons + delta } : i))
        .filter((i) => i.cartons > 0)
    );
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const clearAll = () => setItems([]);

  const resolvedItems = useMemo(() => {
    return items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.slug === item.slug);
        if (!product) return null;
        return { ...item, product };
      })
      .filter((x): x is { slug: string; cartons: number; product: AgarbattiProduct } => x !== null);
  }, [items]);

  const totalCartons = useMemo(
    () => items.reduce((sum, item) => sum + item.cartons, 0),
    [items]
  );

  const buildWhatsAppUrl = () => {
    const lines = [
      "नमस्कार बाळूमामा अगरबत्ती (Balumama Agarbatti),",
      "मला होलसेल दराबाबत चौकशी करायची आहे / Wholesale Quote Inquiry:",
      "",
      ...resolvedItems.map(
        ({ product, cartons }, idx) =>
          `${idx + 1}. ${product.nameEn} (${product.nameMr}) — ${cartons} Case/Bundle (${product.packFormat})`
      ),
      "",
      shopName ? `Shop / Mandir Trust: ${shopName}` : "",
      city ? `City / Taluka: ${city}` : "",
      buyerPhone ? `Contact: ${buyerPhone}` : "",
    ].filter(Boolean);

    return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const value: QuoteDrawerContextValue = {
    items,
    isOpen,
    totalCartons,
    openDrawer: () => setIsOpen(true),
    closeDrawer: () => setIsOpen(false),
    addItem,
    updateQty,
    removeItem,
    clearAll,
  };

  return (
    <QuoteDrawerContext.Provider value={value}>
      {children}

      {/* Backdrop */}
      <div
        aria-hidden={!isOpen}
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-50 bg-[#241410]/55 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Slide-Over Wholesale Quote Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Wholesale Quote List — होलसेल यादी"
        className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-sandstone bg-maroon px-6 py-5 text-champagne">
          <div>
            <p className="font-marathi text-lg leading-snug text-gold-bright">
              होलसेल ऑर्डर यादी
            </p>
            <h2 className="font-display text-2xl tracking-tight text-cream">
              Wholesale Quote Basket
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close wholesale basket"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/25 text-champagne transition-transform hover:bg-maroon-muted active:scale-[0.96]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cream-soft text-maroon">
                <PackageCheck className="h-7 w-7" />
              </div>
              <p className="font-marathi text-lg font-medium text-ink">
                तुमची होलसेल यादी रिकामी आहे
              </p>
              <p className="mt-1 max-w-xs text-sm text-ink-muted">
                Select any signature box or natural pouch from our catalog to request factory-direct wholesale rates.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {resolvedItems.map(({ product, cartons }) => (
                <div
                  key={product.slug}
                  className="flex items-center gap-3.5 rounded-xl border border-sandstone bg-cream-soft/75 p-3"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg editorial-image-outline">
                    <Image
                      src={product.image}
                      alt={`${product.nameEn} (${product.nameMr})`}
                      width={120}
                      height={160}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-marathi text-sm font-medium text-maroon">
                      {product.nameMr}
                    </p>
                    <p className="truncate text-sm font-semibold text-ink">
                      {product.nameEn}
                    </p>
                    <p className="text-xs text-ink-muted">{product.wholesaleMoq}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(product.slug, -1)}
                        aria-label={`Decrease quantity for ${product.nameEn}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-sandstone bg-cream text-ink transition-transform hover:border-maroon active:scale-[0.96]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums w-8 text-center text-sm font-semibold text-ink">
                        {cartons}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.slug, 1)}
                        aria-label={`Increase quantity for ${product.nameEn}`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-sandstone bg-cream text-ink transition-transform hover:border-maroon active:scale-[0.96]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(product.slug)}
                        aria-label={`Remove ${product.nameEn}`}
                        className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-maroon/10 hover:text-maroon"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-5 space-y-3 rounded-xl border border-sandstone bg-cream-soft p-4">
                <p className="text-xs font-semibold tracking-wider text-maroon uppercase">
                  Dealer / Temple Details (Optional)
                </p>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="Shop / Mandir Trust Name (दुकानाचे नाव)"
                  className="w-full rounded-lg border border-sandstone bg-cream px-3 py-2 text-sm text-ink placeholder:text-ink-muted/70"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Taluka (शहर)"
                    className="w-full rounded-lg border border-sandstone bg-cream px-3 py-2 text-sm text-ink placeholder:text-ink-muted/70"
                  />
                  <input
                    type="tel"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    placeholder="Mobile (मोबाईल)"
                    className="w-full rounded-lg border border-sandstone bg-cream px-3 py-2 text-sm text-ink placeholder:text-ink-muted/70"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-sandstone bg-cream-soft px-6 py-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-ink-muted">Total Master Cases / Bundles</span>
            <span className="tabular-nums font-semibold text-maroon">
              {totalCartons} Units
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-cream transition-transform hover:bg-maroon-deep active:scale-[0.96]"
            >
              <MessageCircle className="h-4 w-4 text-gold-bright" />
              <span>Send Wholesale Inquiry on WhatsApp</span>
            </a>

            <a
              href={`tel:+91${BRAND.phones[0].raw}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-maroon/25 bg-cream px-5 py-2.5 text-sm font-semibold text-maroon transition-transform hover:bg-maroon/5 active:scale-[0.96]"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">Call Direct: {BRAND.phones[0].formatted}</span>
            </a>
          </div>
        </div>
      </aside>
    </QuoteDrawerContext.Provider>
  );
}

export function useQuoteDrawer() {
  const ctx = useContext(QuoteDrawerContext);
  if (!ctx) {
    throw new Error("useQuoteDrawer must be used inside QuoteDrawerProvider");
  }
  return ctx;
}
