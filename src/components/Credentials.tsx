import React from "react";
import { firmConfig, getYearsSinceBarAdmission } from "@/config/firm";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function Credentials() {
  const yearsSinceAdmission = getYearsSinceBarAdmission();

  const items = [
    {
      value: String(firmConfig.attorney.barAdmissionYear),
      label: "Florida Bar Admission",
    },
    {
      value: `${yearsSinceAdmission}+`,
      label: "Years Since Admission",
    },
    {
      value: firmConfig.jurisdiction,
      label: "Licensed Attorney",
    },
    {
      value: "Intellectual Property",
      label: "Practice Focus",
    },
  ];

  return (
    <section
      aria-label="Professional Credentials"
      className="bg-[#10243A] border-b border-[#B79A67]/25"
    >
      <div className="editorial-container py-10 lg:py-12">
        <EditorialReveal y={12}>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#B79A67]/25">
            {items.map((item, idx) => (
              <div
                key={item.label}
                className={`py-5 sm:py-4 lg:py-2 ${
                  idx === 0
                    ? "lg:pr-8"
                    : idx === items.length - 1
                      ? "lg:pl-8"
                      : "lg:px-8"
                } ${idx % 2 === 1 ? "sm:pl-8 lg:pl-8" : ""}`}
              >
                <dt className="order-2 mt-2 font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/65">
                  {item.label}
                </dt>
                <dd className="order-1 font-serif text-2xl sm:text-[1.65rem] xl:text-[1.8rem] text-[#D1BA91] font-normal tracking-tight">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </EditorialReveal>
      </div>
    </section>
  );
}
