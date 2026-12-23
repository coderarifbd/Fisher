"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { firmConfig } from "@/config/firm";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-[88vh] lg:min-h-[92vh] w-full flex items-center bg-[#091727] overflow-hidden pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Full-bleed Architectural Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-architecture.jpg"
          alt="Classical American marble colonnade illuminated at twilight"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center scale-[1.01]"
        />
        {/* Deep Navy Architectural Overlays for Authoritative Contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#091727]/95 via-[#091727]/82 to-[#091727]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#091727] via-transparent to-[#091727]/65"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Architectural Hairline Frame Accent */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B79A67]/45 to-transparent z-10"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-7"
          >
            <span className="h-px w-10 bg-[#B79A67]" aria-hidden="true" />
            <p className="font-ui text-[0.72rem] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#D1BA91]">
              INTELLECTUAL PROPERTY LAW
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.45rem] sm:text-[3.35rem] lg:text-[4.25rem] leading-[1.12] tracking-[-0.015em] text-white font-normal"
          >
            Protecting the Identity
            <span className="block mt-1.5 text-white">Behind Your Brand.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base sm:text-[1.125rem] leading-[1.75] text-white/80 font-light"
          >
            Trademark protection and intellectual property counsel for
            businesses navigating an increasingly complex digital world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B79A67] text-[#091727] font-ui text-xs font-semibold uppercase tracking-[0.2em] border border-[#B79A67] hover:bg-[#D1BA91] hover:border-[#D1BA91] transition-colors duration-200"
            >
              <span>Contact the Firm</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#practice-areas"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-ui text-xs font-medium uppercase tracking-[0.2em] border border-white/30 hover:border-[#B79A67] hover:text-[#D1BA91] transition-colors duration-200"
            >
              Explore Our Practice
            </a>
          </motion.div>

          {/* Discreet Professional Credential */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-14 pt-7 border-t border-white/15 max-w-md"
          >
            <p className="font-serif text-[0.95rem] text-white/95 tracking-wide">
              {firmConfig.attorney.shortName}
            </p>
            <p className="mt-1 font-ui text-[0.74rem] uppercase tracking-[0.18em] text-[#D1BA91]/90">
              Admitted to The Florida Bar in {firmConfig.attorney.barAdmissionYear}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
