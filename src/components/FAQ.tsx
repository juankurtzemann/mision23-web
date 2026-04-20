"use client";

import { ScrollReveal } from "./ScrollReveal";
import { faqData } from "@/lib/provinces";

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-surface-alt relative overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="inline-block rounded-full bg-celeste/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-celeste-dark uppercase">
              FAQ
            </span>
            <h2 className="mt-4 font-heading text-3xl font-900 tracking-tight text-text sm:text-4xl">
              Preguntas Frecuentes
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-8">
          {faqData.map((category) => (
            <ScrollReveal key={category.category}>
              <div>
                <h3 className="mb-4 font-heading text-sm font-700 tracking-wider text-celeste-dark uppercase">
                  {category.category}
                </h3>
                <div className="space-y-2">
                  {category.items.map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-xl border border-border bg-white transition-all hover:border-celeste/30"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4">
                        <span className="text-sm font-semibold text-text sm:text-base">
                          {item.q}
                        </span>
                        <span className="faq-icon flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-celeste/10 text-celeste-dark transition-transform duration-200">
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                          </svg>
                        </span>
                      </summary>
                      <div className="faq-content px-5 pb-4 text-sm leading-relaxed text-text-secondary">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
