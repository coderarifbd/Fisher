import React from "react";
import { practiceAreasConfig, type ServiceIconKey } from "@/config/services";
import { EditorialReveal } from "@/components/MotionPrimitives";

function ServiceLineIcon({ type }: { type: ServiceIconKey }) {
  const props = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    className: "w-7 h-7",
    "aria-hidden": true,
  };

  switch (type) {
    case "trademark-protection":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="24" height="24" />
          <path d="M10.5 12H21.5" />
          <path d="M16 12V22" />
          <circle cx="24" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "trademark-infringement":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="14" height="20" />
          <rect x="14" y="6" width="14" height="20" strokeDasharray="2 2.5" />
          <path d="M11 16H21" />
        </svg>
      );
    case "anti-counterfeiting":
      return (
        <svg {...props}>
          <path d="M16 3.5L26 7.5V16C26 22.1 21.6 26.8 16 28.5C10.4 26.8 6 22.1 6 16V7.5L16 3.5Z" />
          <path d="M12 16.2L14.8 19L20.5 13.2" />
        </svg>
      );
    case "digital-brand-protection":
      return (
        <svg {...props}>
          <rect x="3.5" y="5.5" width="25" height="17" />
          <path d="M3.5 10.5H28.5" />
          <path d="M11 26.5H21" />
          <path d="M16 22.5V26.5" />
          <path d="M10 15.5H22" />
        </svg>
      );
    case "domain-disputes":
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="11.5" />
          <ellipse cx="16" cy="16" rx="5.5" ry="11.5" />
          <path d="M4.5 16H27.5" />
          <path d="M6.8 10.5H25.2" />
          <path d="M6.8 21.5H25.2" />
        </svg>
      );
    case "copyright-protection":
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="11.5" />
          <path d="M19.8 12.2C18.8 11.1 17.5 10.5 16 10.5C13 10.5 10.7 13 10.7 16C10.7 19 13 21.5 16 21.5C17.5 21.5 18.8 20.9 19.8 19.8" />
        </svg>
      );
  }
}

export function PracticeAreas() {
  return (
    <section
      id="practice-areas"
      aria-labelledby="practice-areas-heading"
      className="bg-white py-24 lg:py-32 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <EditorialReveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
              <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
                {practiceAreasConfig.eyebrow}
              </p>
            </div>
            <h2
              id="practice-areas-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.2] text-[#091727] font-normal tracking-[-0.01em]"
            >
              {practiceAreasConfig.headline}
            </h2>
          </div>
        </EditorialReveal>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E4E2DC]">
          {practiceAreasConfig.items.map((service, index) => (
            <EditorialReveal
              key={service.number}
              delay={index * 0.05}
              className="group relative bg-white hover:bg-[#F8F7F3] transition-colors duration-300 border-r border-b border-[#E4E2DC] p-8 sm:p-10 flex flex-col justify-between"
            >
              {/* Subtle Gold Top Accent on Hover */}
              <span
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#B79A67] group-hover:w-full transition-all duration-500"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-[2.1rem] leading-none text-[#B79A67] font-normal tracking-wide">
                    {service.number}
                  </span>
                  <span className="text-[#091727]/80 group-hover:text-[#B79A67] transition-colors duration-300">
                    <ServiceLineIcon type={service.icon} />
                  </span>
                </div>

                <div
                  className="my-6 h-px w-10 bg-[#E4E2DC] group-hover:w-16 group-hover:bg-[#B79A67] transition-all duration-300"
                  aria-hidden="true"
                />

                <h3 className="font-serif text-[1.2rem] leading-snug text-[#091727] font-normal">
                  {service.title}
                </h3>

                <p className="mt-4 text-[0.94rem] leading-[1.78] text-[#414750]">
                  {service.description}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
