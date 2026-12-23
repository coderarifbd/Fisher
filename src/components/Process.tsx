import React from "react";
import { processConfig } from "@/config/process";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function Process() {
  return (
    <section
      id="our-approach"
      aria-labelledby="process-heading"
      className="bg-[#F8F7F3] py-24 lg:py-32 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <EditorialReveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
              <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
                {processConfig.eyebrow}
              </p>
            </div>
            <h2
              id="process-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.2] text-[#091727] font-normal tracking-[-0.01em]"
            >
              {processConfig.headline}
            </h2>
          </div>
        </EditorialReveal>

        {/* Horizontal 4-Step Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop horizontal connecting gold rule */}
          <div
            className="hidden lg:block absolute top-[46px] left-0 right-0 h-px bg-[#B79A67]/40"
            aria-hidden="true"
          />

          {/* Mobile vertical connecting gold rule */}
          <div
            className="lg:hidden absolute top-4 bottom-4 left-[15px] w-px bg-[#B79A67]/45"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {processConfig.steps.map((step, index) => (
              <EditorialReveal
                key={step.stepNumber}
                delay={index * 0.08}
                className="relative pl-12 lg:pl-0"
              >
                {/* Mobile Node */}
                <span
                  className="lg:hidden absolute left-[10px] top-[10px] w-[11px] h-[11px] bg-[#F8F7F3] border border-[#B79A67]"
                  aria-hidden="true"
                />

                {/* Desktop Number + Node */}
                <div className="flex items-baseline justify-between lg:block">
                  <span className="font-display text-4xl lg:text-[3.1rem] leading-none text-[#B79A67] font-normal">
                    {step.stepNumber}
                  </span>
                  <div className="hidden lg:flex items-center mt-4 mb-7">
                    <span
                      className="w-2.5 h-2.5 bg-[#F8F7F3] border border-[#B79A67] relative z-10"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <p className="mt-2 lg:mt-0 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#747B84]">
                  {step.label}
                </p>

                <h3 className="mt-2.5 font-serif text-xl text-[#091727] font-normal">
                  {step.title}
                </h3>

                <p className="mt-3.5 text-[0.94rem] leading-[1.78] text-[#414750]">
                  {step.description}
                </p>
              </EditorialReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
