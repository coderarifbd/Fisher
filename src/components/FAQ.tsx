"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqConfig } from "@/config/faq";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((current) => (current === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F8F7F3] py-24 lg:py-32 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <EditorialReveal>
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
                <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
                  {faqConfig.eyebrow}
                </p>
              </div>
              <h2
                id="faq-heading"
                className="font-serif text-3xl sm:text-[2.2rem] leading-[1.24] text-[#091727] font-normal tracking-[-0.01em]"
              >
                {faqConfig.headline}
              </h2>
              <p className="mt-5 text-[0.94rem] leading-[1.78] text-[#747B84]">
                General information regarding trademark rights, digital brand
                enforcement procedures, and initial inquiries with the firm.
              </p>
            </EditorialReveal>
          </div>

          {/* Right Column Minimalist Accordion */}
          <div className="lg:col-span-8">
            <EditorialReveal delay={0.08}>
              <div className="border-t border-[#E4E2DC] divide-y divide-[#E4E2DC]">
                {faqConfig.items.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const buttonId = `faq-trigger-${item.number}`;
                  const panelId = `faq-panel-${item.number}`;

                  return (
                    <div key={item.number} className="py-1">
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(idx)}
                          className="w-full py-6 flex items-start justify-between gap-6 text-left group cursor-pointer"
                        >
                          <span className="flex items-baseline gap-5">
                            <span className="font-display text-xl text-[#B79A67] shrink-0">
                              {item.number}
                            </span>
                            <span className="font-serif text-[1.08rem] sm:text-[1.15rem] leading-snug text-[#091727] group-hover:text-[#10243A] transition-colors">
                              {item.question}
                            </span>
                          </span>

                          <span
                            className="mt-1 shrink-0 w-7 h-7 flex items-center justify-center border border-[#E4E2DC] text-[#091727] group-hover:border-[#B79A67] group-hover:text-[#B79A67] transition-colors"
                            aria-hidden="true"
                          >
                            {isOpen ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pb-7 pl-10 sm:pl-11 pr-4 sm:pr-10 text-[0.96rem] leading-[1.82] text-[#414750]">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
