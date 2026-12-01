"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { FAQS, type FaqEntry } from "@/data/faq";
import { useLanguage } from "@/components/LanguageProvider";

export function FaqAccordion({
  items = FAQS,
  compact = false,
}: {
  items?: FaqEntry[];
  compact?: boolean;
}) {
  const { mode } = useLanguage();
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <section
      id="faq"
      className="scroll-mt-28 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-sandstone pb-6 sm:flex-row sm:items-end">
          <div data-reveal="fade-up">
            <p className="font-marathi text-lg font-medium text-maroon">
              नेहमी विचारले जाणारे प्रश्न • ग्राहक व वितरक माहिती
            </p>
            <h2 className="mt-1 font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl text-balance-heading">
              Frequently Asked Questions
            </h2>
          </div>

          {compact && (
            <Link
              href="/faq/"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-maroon underline underline-offset-4 hover:text-maroon-deep"
            >
              <span>All FAQs & Shipping Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-8 divide-y divide-sandstone border-b border-sandstone">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="flex w-full items-start justify-between gap-4 text-left transition-colors hover:text-maroon"
                >
                  <div className="space-y-1">
                    {mode !== "en" && (
                      <span className="block font-marathi text-base font-medium text-maroon sm:text-lg">
                        {item.questionMr}
                      </span>
                    )}
                    <span className="block font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">
                      {item.questionEn}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-maroon bg-maroon text-cream"
                        : "border-sandstone bg-cream-soft text-ink"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-3 max-w-3xl space-y-2 pr-10 text-sm leading-relaxed text-ink-muted">
                      {mode !== "en" && (
                        <p className="font-marathi text-base text-ink/90">
                          {item.answerMr}
                        </p>
                      )}
                      {mode !== "mr" && <p>{item.answerEn}</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
