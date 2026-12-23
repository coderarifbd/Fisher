import React from "react";
import { platformsConfig } from "@/config/platforms";
import { firmConfig } from "@/config/firm";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function Platforms() {
  return (
    <section
      id="brand-protection"
      aria-labelledby="platforms-heading"
      className="bg-[#091727] text-white py-24 lg:py-32 border-b border-[#B79A67]/20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Section Header & Copy */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
                <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#D1BA91]">
                  {platformsConfig.eyebrow}
                </p>
              </div>

              <h2
                id="platforms-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.2] text-white font-normal tracking-[-0.01em]"
              >
                {platformsConfig.headlineLine1}
                <span className="block mt-1">
                  {platformsConfig.headlineLine2}
                </span>
              </h2>

              <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.8] text-white/75 font-light">
                {platformsConfig.supportingCopy.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </EditorialReveal>
          </div>

          {/* Categorized Platform Grid */}
          <div className="lg:col-span-7 space-y-10">
            {platformsConfig.categories.map((category, categoryIdx) => (
              <EditorialReveal key={category.id} delay={categoryIdx * 0.08}>
                <div>
                  <div className="flex items-center justify-between pb-3.5 border-b border-[#B79A67]/30">
                    <h3 className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#D1BA91]">
                      {category.label}
                    </h3>
                    <span className="font-ui text-[0.68rem] tracking-[0.18em] text-white/40 uppercase">
                      {category.platforms.length === 1
                        ? "1 Platform"
                        : `${category.platforms.length} Platforms`}
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                    {category.platforms.map((platform) => (
                      <li
                        key={platform.id}
                        className="group flex items-center justify-center gap-3.5 min-h-[76px] px-6 py-5 bg-[#10243A]/75 border border-white/10 hover:border-[#B79A67]/55 hover:bg-[#10243A] transition-colors duration-250"
                      >
                        {platform.logoSrc && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={platform.logoSrc}
                            alt=""
                            aria-hidden="true"
                            className="w-5 h-5 object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity duration-250 shrink-0"
                          />
                        )}
                        <span className="font-ui text-[0.94rem] font-medium tracking-[0.06em] text-white/90 group-hover:text-white transition-colors">
                          {platform.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </EditorialReveal>
            ))}

            <EditorialReveal delay={0.25}>
              <p className="pt-4 border-t border-white/10 text-xs leading-relaxed text-white/50">
                {firmConfig.legal.platformDisclaimer}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
