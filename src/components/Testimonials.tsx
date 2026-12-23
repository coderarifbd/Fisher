import React from "react";
import { ExternalLink } from "lucide-react";
import { testimonialsConfig } from "@/config/testimonials";
import { EditorialReveal } from "@/components/MotionPrimitives";

/**
 * Conditional Client Testimonials section.
 * Remains completely hidden until `showTestimonials` is true and authentic,
 * publication-authorized testimonials are provided.
 */
export function Testimonials() {
  if (!testimonialsConfig.showTestimonials) {
    return null;
  }

  const verifiedItems = testimonialsConfig.items
    .filter((item) => item.publicationAuthorized)
    .slice(0, 6);

  if (verifiedItems.length === 0) {
    return null;
  }

  return (
    <section
      id="client-perspectives"
      aria-labelledby="testimonials-heading"
      className="bg-[#F8F7F3] py-24 lg:py-32 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <EditorialReveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
              <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
                {testimonialsConfig.eyebrow}
              </p>
            </div>
            <h2
              id="testimonials-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.2] text-[#091727] font-normal"
            >
              {testimonialsConfig.headline}
            </h2>
          </div>
        </EditorialReveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {verifiedItems.map((item, idx) => (
            <EditorialReveal
              key={item.id}
              delay={idx * 0.06}
              className="bg-white border border-[#E4E2DC] p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <span
                  className="block font-display text-6xl leading-none text-[#B79A67]/70 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-[0.98rem] leading-[1.8] text-[#414750]">
                  {item.quote}
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4E2DC]">
                <p className="font-serif text-base text-[#091727]">
                  {item.clientName}
                </p>
                <p className="mt-1 text-xs text-[#747B84]">
                  {item.professionalPosition}, {item.companyName}
                </p>
                <div className="mt-3 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.16em] text-[#747B84] font-ui">
                  <span>{item.reviewDate}</span>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#091727] hover:text-[#B79A67] transition-colors"
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
