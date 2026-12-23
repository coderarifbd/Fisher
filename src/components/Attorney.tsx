import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { firmConfig } from "@/config/firm";
import { FisherMonogram } from "@/components/BrandLogo";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function Attorney() {
  const { attorney } = firmConfig;

  const credentialsList = [
    { label: "Full Name", value: attorney.fullName },
    { label: "Law Firm", value: firmConfig.legalEntity },
    { label: "Florida Bar Number", value: attorney.barNumber },
    { label: "Florida Bar Admission", value: attorney.barAdmissionDisplay },
    {
      label: "Education",
      value: `${attorney.education.institution}, ${attorney.education.school} (${attorney.education.graduationYear})`,
    },
  ];

  return (
    <section
      id="attorney"
      aria-labelledby="attorney-heading"
      className="bg-white py-24 lg:py-32 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Portrait or Architectural Monogram Plate */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              {attorney.portraitSrc ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#091727] border border-[#E4E2DC]">
                  <Image
                    src={attorney.portraitSrc}
                    alt={`${attorney.fullName}, ${attorney.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="relative bg-[#091727] text-white p-10 sm:p-12 border border-[#091727] shadow-[0_24px_54px_rgba(9,23,39,0.12)]">
                  {/* Inner Architectural Gold Frame */}
                  <div
                    className="pointer-events-none absolute inset-4 border border-[#B79A67]/35"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col items-center text-center py-8 sm:py-12">
                    <FisherMonogram tone="gold" className="w-20 h-20" />

                    <div
                      className="my-8 h-px w-16 bg-[#B79A67]/60"
                      aria-hidden="true"
                    />

                    <p className="font-ui text-[0.68rem] uppercase tracking-[0.28em] text-[#D1BA91]">
                      Principal Attorney
                    </p>

                    <p className="mt-3 font-serif text-2xl sm:text-[1.65rem] text-white font-normal leading-snug">
                      {attorney.fullName}
                    </p>

                    <p className="mt-2 font-ui text-xs uppercase tracking-[0.2em] text-white/70">
                      {attorney.title} &middot; {attorney.practiceSubtitle}
                    </p>

                    <div className="mt-10 pt-8 border-t border-white/15 w-full max-w-xs space-y-2.5 text-xs">
                      <div className="flex items-center justify-between text-white/75">
                        <span className="uppercase tracking-[0.16em] text-white/50 font-ui text-[0.66rem]">
                          Bar Number
                        </span>
                        <span className="font-serif text-sm text-[#D1BA91]">
                          {attorney.barNumber}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-white/75">
                        <span className="uppercase tracking-[0.16em] text-white/50 font-ui text-[0.66rem]">
                          Admitted
                        </span>
                        <span className="font-serif text-sm text-white/95">
                          {attorney.barAdmissionDisplay}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-white/75">
                        <span className="uppercase tracking-[0.16em] text-white/50 font-ui text-[0.66rem]">
                          Jurisdiction
                        </span>
                        <span className="font-serif text-sm text-white/95">
                          State of Florida
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </EditorialReveal>
          </div>

          {/* Attorney Biography & Verifiable Credentials */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
                <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
                  PRINCIPAL ATTORNEY
                </p>
              </div>

              <h2
                id="attorney-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.18] text-[#091727] font-normal tracking-[-0.01em]"
              >
                {attorney.fullName}
              </h2>

              <p className="mt-3 font-ui text-xs sm:text-[0.8rem] uppercase tracking-[0.22em] text-[#747B84]">
                {attorney.title} &nbsp;|&nbsp; {attorney.practiceSubtitle}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <div className="mt-8 space-y-5 text-[1rem] sm:text-[1.04rem] leading-[1.82] text-[#414750]">
                {attorney.biography.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </EditorialReveal>

            {/* Structured Professional Information Table */}
            <EditorialReveal delay={0.14}>
              <div className="mt-10 border-t border-[#E4E2DC]">
                <dl className="divide-y divide-[#E4E2DC]">
                  {credentialsList.map((row) => (
                    <div
                      key={row.label}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#747B84]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 text-[0.95rem] text-[#091727] font-normal">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                  {attorney.barStandingVerified && attorney.barStandingText && (
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                      <dt className="sm:col-span-4 font-ui text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#747B84]">
                        Bar Standing
                      </dt>
                      <dd className="sm:col-span-8 text-[0.95rem] text-[#091727] font-normal">
                        {attorney.barStandingText}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </EditorialReveal>

            {/* Official Florida Bar Verification CTA */}
            <EditorialReveal delay={0.2}>
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={attorney.barProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#091727] text-white font-ui text-xs font-medium uppercase tracking-[0.2em] border border-[#091727] hover:bg-[#10243A] hover:border-[#B79A67] transition-colors duration-200"
                >
                  <span>Verify Florida Bar Profile</span>
                  <ExternalLink className="w-4 h-4 text-[#D1BA91]" aria-hidden="true" />
                </a>
                <p className="text-xs text-[#747B84]">
                  Opens the official directory of The Florida Bar in a new tab.
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
