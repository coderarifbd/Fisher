"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { firmConfig } from "@/config/firm";
import { BrandLogo } from "@/components/BrandLogo";

type ModalKey = "privacy" | "disclaimer" | "advertising" | null;

export function Footer() {
  const [activeModal, setActiveModal] = useState<ModalKey>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveModal(null);
      }
    };
    if (activeModal) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeModal]);

  const { contact, attorney, legal } = firmConfig;

  return (
    <footer className="bg-[#091727] text-white/80">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/10">
          {/* Brand & Firm Identity */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#top"
              aria-label="FISHER Intellectual Property Law — Back to top"
            >
              <BrandLogo variant="horizontal-white" />
            </a>

            <div className="pt-2 space-y-1.5 text-sm text-white/70">
              <p className="font-serif text-white/95">{firmConfig.legalEntity}</p>
              <p>
                {attorney.fullName}, {attorney.title}
              </p>
              <p className="text-xs text-white/55">
                Florida Bar No. {attorney.barNumber} &middot; Admitted{" "}
                {attorney.barAdmissionDisplay}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-ui text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#D1BA91]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {firmConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-white/75 hover:text-[#D1BA91] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Correspondence & Verification */}
          <div className="lg:col-span-5 space-y-5 text-sm">
            <h3 className="font-ui text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#D1BA91]">
              Firm Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
              <div>
                <p className="font-ui text-[0.65rem] uppercase tracking-[0.2em] text-white/45">
                  Mailing Address
                </p>
                <address className="mt-2 not-italic text-white/75 leading-relaxed text-[0.86rem]">
                  <span className="block">{contact.mailingAddress.recipient}</span>
                  <span className="block">{contact.mailingAddress.line1}</span>
                  <span className="block">
                    {contact.mailingAddress.cityStateZip}
                  </span>
                  <span className="block">{contact.mailingAddress.country}</span>
                </address>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="font-ui text-[0.65rem] uppercase tracking-[0.2em] text-white/45">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1.5 inline-block text-white/90 hover:text-[#D1BA91] transition-colors text-[0.86rem]"
                  >
                    {contact.email}
                  </a>
                </div>

                <div>
                  <p className="font-ui text-[0.65rem] uppercase tracking-[0.2em] text-white/45">
                    {contact.officeLocation.confirmed
                      ? contact.officeLocation.label
                      : "Jurisdiction"}
                  </p>
                  <p className="mt-1.5 text-white/80 text-[0.86rem]">
                    {contact.officeLocation.display}
                  </p>
                </div>

                <div>
                  <a
                    href={attorney.barProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-ui text-[0.72rem] uppercase tracking-[0.16em] text-[#D1BA91] hover:text-white transition-colors"
                  >
                    <span>Verify Florida Bar Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimers */}
        <div className="py-8 border-b border-white/10 space-y-3 text-xs leading-relaxed text-white/55">
          <p>{legal.footerDisclaimer}</p>
          <p>{legal.trademarkDisclaimer}</p>
        </div>

        {/* Bottom Copyright & Accessible Legal Modals */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            &copy; {currentYear} {firmConfig.legalEntity} All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => setActiveModal("privacy")}
              className="hover:text-[#D1BA91] transition-colors cursor-pointer"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={() => setActiveModal("disclaimer")}
              className="hover:text-[#D1BA91] transition-colors cursor-pointer"
            >
              Legal Disclaimer
            </button>
            <button
              type="button"
              onClick={() => setActiveModal("advertising")}
              className="hover:text-[#D1BA91] transition-colors cursor-pointer"
            >
              Attorney Advertising Disclosure
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Modal Dialog (preserves 100% single-page architecture) */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#091727]/80 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#F8F7F3] text-[#091727] border border-[#B79A67]/60 shadow-2xl p-8 sm:p-10 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4E2DC]">
              <div>
                <p className="font-ui text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#B79A67]">
                  {firmConfig.legalEntity}
                </p>
                <h2
                  id="legal-modal-title"
                  className="mt-2 font-serif text-2xl text-[#091727] font-normal"
                >
                  {activeModal === "privacy" && "Privacy Notice"}
                  {activeModal === "disclaimer" && "Legal Disclaimer"}
                  {activeModal === "advertising" &&
                    "Attorney Advertising Disclosure"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
                className="w-9 h-9 flex items-center justify-center border border-[#E4E2DC] text-[#091727] hover:border-[#B79A67] hover:text-[#B79A67] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-[1.8] text-[#414750]">
              {activeModal === "privacy" && (
                <>
                  <p>
                    {firmConfig.legalEntity} respects the privacy of visitors to
                    this website. Information submitted voluntarily through the
                    contact form is used solely to review and respond to your
                    inquiry.
                  </p>
                  <p>
                    Contact form submissions are transmitted directly to the
                    firm&apos;s authorized email address ({contact.email}) and
                    are not sold, rented, or disclosed to third parties for
                    marketing purposes. This website does not unnecessarily
                    retain contact form submissions in a public database.
                  </p>
                  <p>
                    Please do not transmit confidential, privileged, or
                    time-sensitive legal information through the website contact
                    form prior to the establishment of a formal attorney-client
                    relationship.
                  </p>
                </>
              )}

              {activeModal === "disclaimer" && (
                <>
                  <p>{legal.footerDisclaimer}</p>
                  <p>
                    Viewing this website, transmitting an inquiry through the
                    contact form, or sending electronic mail to the firm does
                    not create an attorney-client relationship between you and{" "}
                    {firmConfig.legalEntity} or {attorney.fullName}. An
                    attorney-client relationship is established only through a
                    written engagement agreement executed by the firm and the
                    client.
                  </p>
                  <p>{legal.trademarkDisclaimer}</p>
                  <p>{legal.platformDisclaimer}</p>
                </>
              )}

              {activeModal === "advertising" && (
                <>
                  <p>{legal.attorneyAdvertisingNotice}</p>
                  <p>
                    This website may be considered attorney advertising under
                    applicable rules of professional conduct. The scope of
                    representation in any matter depends upon the specific facts
                    and applicable law, and prior results do not guarantee a
                    similar outcome.
                  </p>
                  <p>
                    Official bar admission details for {attorney.fullName}{" "}
                    (Florida Bar Number {attorney.barNumber}) may be verified
                    directly through{" "}
                    <a
                      href={attorney.barProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#091727] underline decoration-[#B79A67] underline-offset-4 hover:text-[#B79A67]"
                    >
                      The Florida Bar official directory
                    </a>
                    .
                  </p>
                </>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#E4E2DC] flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-6 py-2.5 bg-[#091727] text-white font-ui text-xs uppercase tracking-[0.2em] hover:bg-[#10243A] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
