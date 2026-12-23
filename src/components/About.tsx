import React from "react";
import Image from "next/image";
import { firmConfig } from "@/config/firm";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function About() {
  return (
    <section
      id="the-firm"
      aria-labelledby="about-heading"
      className="bg-[#F8F7F3] py-24 lg:py-32 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3.5 mb-6">
                <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
                <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
                  {firmConfig.about.eyebrow}
                </p>
              </div>

              <h2
                id="about-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.2] text-[#091727] font-normal tracking-[-0.01em]"
              >
                {firmConfig.about.headlineLine1}
                <span className="block mt-1">
                  {firmConfig.about.headlineLine2}
                </span>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="mt-10 pl-6 sm:pl-8 border-l border-[#B79A67] space-y-5 text-[1rem] sm:text-[1.05rem] leading-[1.82] text-[#414750]">
                {firmConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="mt-10 pt-8 border-t border-[#E4E2DC] flex flex-wrap items-center gap-x-10 gap-y-4">
                <div>
                  <p className="font-ui text-[0.68rem] uppercase tracking-[0.2em] text-[#747B84]">
                    Legal Entity
                  </p>
                  <p className="mt-1 font-serif text-base text-[#091727]">
                    {firmConfig.legalEntity}
                  </p>
                </div>
                <div className="h-8 w-px bg-[#E4E2DC] hidden sm:block" aria-hidden="true" />
                <div>
                  <p className="font-ui text-[0.68rem] uppercase tracking-[0.2em] text-[#747B84]">
                    Florida Bar Admission
                  </p>
                  <p className="mt-1 font-serif text-base text-[#091727]">
                    {firmConfig.attorney.barAdmissionDisplay} &middot; No.{" "}
                    {firmConfig.attorney.barNumber}
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Architectural Photography Column */}
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.15}>
              <div className="relative">
                {/* Subtle Architectural Offset Frame */}
                <div
                  className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#B79A67]/45 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#091727] shadow-[0_24px_54px_rgba(9,23,39,0.12)]">
                  <Image
                    src="/images/about-architecture.jpg"
                    alt="Classical architectural wood paneling, marble pilaster, and legal library interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#091727]/55 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
                    <div className="border-l-2 border-[#B79A67] pl-4">
                      <p className="font-ui text-[0.66rem] uppercase tracking-[0.22em] text-[#D1BA91]">
                        {firmConfig.legalEntity}
                      </p>
                      <p className="mt-1 font-serif text-sm text-white/95">
                        Florida Intellectual Property Counsel
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
