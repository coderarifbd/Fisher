"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { firmConfig } from "@/config/firm";
import { BrandLogo } from "@/components/BrandLogo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#091727]/96 backdrop-blur-md border-b border-[#B79A67]/25 shadow-[0_8px_32px_rgba(9,23,39,0.28)]"
          : "bg-gradient-to-b from-[#091727]/85 via-[#091727]/45 to-transparent border-b border-white/10"
      }`}
    >
      <div className="editorial-container">
        <div className="flex items-center justify-between h-20 lg:h-[88px]">
          <a
            href="#top"
            aria-label="FISHER Intellectual Property Law — Return to top"
            className="focus-visible:outline-[#B79A67]"
          >
            <BrandLogo variant="horizontal-white" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            <ul className="flex items-center gap-7 xl:gap-9">
              {firmConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative font-ui text-[0.78rem] uppercase tracking-[0.16em] text-white/85 hover:text-[#D1BA91] transition-colors duration-200 py-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#B79A67] hover:after:w-full after:transition-all after:duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={firmConfig.primaryCta.href}
              className="inline-flex items-center justify-center px-6 py-3 bg-[#B79A67] text-[#091727] font-ui text-[0.74rem] font-semibold uppercase tracking-[0.18em] border border-[#B79A67] hover:bg-[#D1BA91] hover:border-[#D1BA91] transition-colors duration-200"
            >
              {firmConfig.primaryCta.label}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/20 hover:border-[#B79A67] hover:text-[#D1BA91] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#091727] border-t border-[#B79A67]/25 px-6 pt-6 pb-10 min-h-[calc(100vh-5rem)] flex flex-col justify-between"
        >
          <nav aria-label="Mobile Navigation">
            <ul className="divide-y divide-white/10">
              {firmConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 font-serif text-lg text-white/95 hover:text-[#D1BA91] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a
                href={firmConfig.primaryCta.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full py-4 bg-[#B79A67] text-[#091727] font-ui text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#D1BA91] transition-colors"
              >
                {firmConfig.primaryCta.label}
              </a>
            </div>
          </nav>

          <div className="pt-8 border-t border-white/10 text-xs text-white/60 space-y-1.5">
            <p className="text-[#D1BA91] uppercase tracking-[0.18em] font-ui">
              {firmConfig.legalEntity}
            </p>
            <p>
              {firmConfig.attorney.fullName} &middot; Florida Bar No.{" "}
              {firmConfig.attorney.barNumber}
            </p>
            <p>{firmConfig.contact.email}</p>
          </div>
        </div>
      )}
    </header>
  );
}
