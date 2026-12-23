"use client";

import React, { useState, useRef } from "react";
import {
  ExternalLink,
  Mail,
  MapPin,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { firmConfig } from "@/config/firm";
import { EditorialReveal } from "@/components/MotionPrimitives";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  companyWebsite: string;
  country: string;
  inquiryType: string;
  message: string;
  acknowledgment: boolean;
  honeypot: string;
}

const initialFormState: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  companyWebsite: "",
  country: "",
  inquiryType: firmConfig.contact.inquiryTypes[0],
  message: "",
  acknowledgment: false,
  honeypot: "",
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

export function Contact() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string>("");
  const loadedAtRef = useRef<number>(Date.now());

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = e.target;
    const name = target.name as keyof FormState;
    const value =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target.value;

    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!form.companyName.trim()) {
      errors.companyName = "Please enter your company or organization name.";
    }
    if (
      !form.businessEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())
    ) {
      errors.businessEmail = "Please enter a valid business email address.";
    }
    if (form.companyWebsite.trim()) {
      const urlCandidate = /^https?:\/\//i.test(form.companyWebsite.trim())
        ? form.companyWebsite.trim()
        : `https://${form.companyWebsite.trim()}`;
      try {
        const parsed = new URL(urlCandidate);
        if (!parsed.hostname.includes(".")) {
          errors.companyWebsite = "Please enter a valid website address.";
        }
      } catch {
        errors.companyWebsite = "Please enter a valid website address.";
      }
    }
    if (!form.country.trim()) {
      errors.country = "Please enter your country.";
    }
    if (!form.inquiryType) {
      errors.inquiryType = "Please select a type of inquiry.";
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      errors.message =
        "Please provide a brief description of your inquiry (at least 15 characters).";
    }
    if (!form.acknowledgment) {
      errors.acknowledgment =
        "You must acknowledge the non-representation notice before submitting.";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.success) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "Your inquiry could not be delivered at this time. Please email the firm directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your inquiry has been transmitted to A. W. Fisher, III P.A."
      );
      setForm(initialFormState);
      loadedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setServerMessage(
        `A network error occurred while transmitting your inquiry. Please contact ${firmConfig.contact.email} directly.`
      );
    }
  };

  const { contact, attorney } = firmConfig;
  const hasTelephone = contact.telephone.trim().length > 0;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#091727] text-white py-24 lg:py-32 border-b border-[#B79A67]/20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Direct Firm Details */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="flex items-center gap-3.5 mb-5">
                <span className="h-px w-8 bg-[#B79A67]" aria-hidden="true" />
                <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#D1BA91]">
                  CONTACT THE FIRM
                </p>
              </div>

              <h2
                id="contact-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.55rem] leading-[1.2] text-white font-normal tracking-[-0.01em]"
              >
                Discuss Your Intellectual
                <span className="block mt-1">Property Matter.</span>
              </h2>

              <p className="mt-6 text-[0.98rem] leading-[1.8] text-white/75 font-light max-w-md">
                Contact the firm to discuss your trademark, intellectual
                property or digital brand protection concerns.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="mt-10 pt-10 border-t border-white/15 space-y-8">
                <div>
                  <p className="font-serif text-xl text-white">
                    {firmConfig.legalEntity}
                  </p>
                  <p className="mt-1.5 text-sm text-white/75">
                    {attorney.fullName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D1BA91] font-ui mt-0.5">
                    {attorney.title}
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <Mail
                    className="w-4 h-4 text-[#B79A67] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-ui text-[0.68rem] uppercase tracking-[0.22em] text-white/50">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1.5 inline-block text-base text-white hover:text-[#D1BA91] transition-colors border-b border-white/25 hover:border-[#D1BA91] pb-0.5"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                {/* Optional Telephone (rendered strictly only if manually populated) */}
                {hasTelephone && (
                  <div className="flex items-start gap-4">
                    <ShieldCheck
                      className="w-4 h-4 text-[#B79A67] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-ui text-[0.68rem] uppercase tracking-[0.22em] text-white/50">
                        Telephone
                      </p>
                      <p className="mt-1.5 text-base text-white">
                        {contact.telephone}
                      </p>
                    </div>
                  </div>
                )}

                {/* Mailing Address */}
                <div className="flex items-start gap-4">
                  <MapPin
                    className="w-4 h-4 text-[#B79A67] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-ui text-[0.68rem] uppercase tracking-[0.22em] text-white/50">
                      Mailing Address
                    </p>
                    <address className="mt-1.5 not-italic text-sm leading-relaxed text-white/85">
                      <span className="block">{contact.mailingAddress.recipient}</span>
                      <span className="block">{contact.mailingAddress.line1}</span>
                      <span className="block">
                        {contact.mailingAddress.cityStateZip}
                      </span>
                      <span className="block">{contact.mailingAddress.country}</span>
                    </address>
                    {contact.officeLocation.confirmed && (
                      <p className="mt-2 text-xs text-white/55">
                        Office Location: {contact.officeLocation.display}
                      </p>
                    )}
                  </div>
                </div>

                {/* Florida Bar */}
                <div className="flex items-start gap-4">
                  <ShieldCheck
                    className="w-4 h-4 text-[#B79A67] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-ui text-[0.68rem] uppercase tracking-[0.22em] text-white/50">
                      Florida Bar
                    </p>
                    <p className="mt-1.5 text-sm text-white/90">
                      Bar Number {attorney.barNumber}
                    </p>
                    <a
                      href={attorney.barProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 font-ui text-xs uppercase tracking-[0.16em] text-[#D1BA91] hover:text-white transition-colors"
                    >
                      <span>Official Florida Bar Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.12}>
              <div className="bg-[#10243A] border border-[#B79A67]/25 p-7 sm:p-10 lg:p-12">
                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-10 text-center space-y-5"
                  >
                    <CheckCircle2
                      className="w-11 h-11 text-[#D1BA91] mx-auto"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-2xl text-white font-normal">
                      Inquiry Received
                    </h3>
                    <p className="text-sm leading-relaxed text-white/80 max-w-md mx-auto">
                      {serverMessage}
                    </p>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle");
                          setServerMessage("");
                        }}
                        className="px-6 py-3 border border-[#B79A67] text-[#D1BA91] font-ui text-xs uppercase tracking-[0.2em] hover:bg-[#B79A67] hover:text-[#091727] transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Honeypot field for automated spam filtering */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-honeypot">
                        Leave this field blank
                      </label>
                      <input
                        id="contact-honeypot"
                        name="honeypot"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.honeypot}
                        onChange={handleChange}
                      />
                    </div>

                    {status === "error" && serverMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 p-4 bg-[#091727]/80 border border-amber-400/50 text-sm text-amber-100"
                      >
                        <AlertCircle
                          className="w-4 h-4 text-amber-300 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{serverMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                        >
                          Full Name <span className="text-[#D1BA91]">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.fullName}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          aria-describedby={
                            fieldErrors.fullName ? "fullName-error" : undefined
                          }
                          className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors outline-none"
                          placeholder="Your full name"
                        />
                        {fieldErrors.fullName && (
                          <p
                            id="fullName-error"
                            className="mt-1.5 text-xs text-amber-300"
                          >
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Company Name */}
                      <div>
                        <label
                          htmlFor="companyName"
                          className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                        >
                          Company Name <span className="text-[#D1BA91]">*</span>
                        </label>
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          required
                          autoComplete="organization"
                          value={form.companyName}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.companyName)}
                          aria-describedby={
                            fieldErrors.companyName
                              ? "companyName-error"
                              : undefined
                          }
                          className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors outline-none"
                          placeholder="Company or brand name"
                        />
                        {fieldErrors.companyName && (
                          <p
                            id="companyName-error"
                            className="mt-1.5 text-xs text-amber-300"
                          >
                            {fieldErrors.companyName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Business Email Address */}
                      <div>
                        <label
                          htmlFor="businessEmail"
                          className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                        >
                          Business Email Address{" "}
                          <span className="text-[#D1BA91]">*</span>
                        </label>
                        <input
                          id="businessEmail"
                          name="businessEmail"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.businessEmail}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.businessEmail)}
                          aria-describedby={
                            fieldErrors.businessEmail
                              ? "businessEmail-error"
                              : undefined
                          }
                          className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors outline-none"
                          placeholder="name@company.com"
                        />
                        {fieldErrors.businessEmail && (
                          <p
                            id="businessEmail-error"
                            className="mt-1.5 text-xs text-amber-300"
                          >
                            {fieldErrors.businessEmail}
                          </p>
                        )}
                      </div>

                      {/* Company Website */}
                      <div>
                        <label
                          htmlFor="companyWebsite"
                          className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                        >
                          Company Website
                        </label>
                        <input
                          id="companyWebsite"
                          name="companyWebsite"
                          type="url"
                          autoComplete="url"
                          value={form.companyWebsite}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.companyWebsite)}
                          aria-describedby={
                            fieldErrors.companyWebsite
                              ? "companyWebsite-error"
                              : undefined
                          }
                          className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors outline-none"
                          placeholder="https://www.company.com"
                        />
                        {fieldErrors.companyWebsite && (
                          <p
                            id="companyWebsite-error"
                            className="mt-1.5 text-xs text-amber-300"
                          >
                            {fieldErrors.companyWebsite}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Country */}
                      <div>
                        <label
                          htmlFor="country"
                          className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                        >
                          Country <span className="text-[#D1BA91]">*</span>
                        </label>
                        <input
                          id="country"
                          name="country"
                          type="text"
                          required
                          autoComplete="country-name"
                          value={form.country}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.country)}
                          aria-describedby={
                            fieldErrors.country ? "country-error" : undefined
                          }
                          className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors outline-none"
                          placeholder="United States"
                        />
                        {fieldErrors.country && (
                          <p
                            id="country-error"
                            className="mt-1.5 text-xs text-amber-300"
                          >
                            {fieldErrors.country}
                          </p>
                        )}
                      </div>

                      {/* Type of Inquiry */}
                      <div>
                        <label
                          htmlFor="inquiryType"
                          className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                        >
                          Type of Inquiry{" "}
                          <span className="text-[#D1BA91]">*</span>
                        </label>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          required
                          value={form.inquiryType}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.inquiryType)}
                          className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white transition-colors outline-none"
                        >
                          {contact.inquiryTypes.map((type) => (
                            <option
                              key={type}
                              value={type}
                              className="bg-[#091727] text-white"
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block font-ui text-[0.7rem] uppercase tracking-[0.2em] text-white/75 mb-2"
                      >
                        Message <span className="text-[#D1BA91]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={
                          fieldErrors.message ? "message-error" : undefined
                        }
                        className="w-full bg-[#091727] border border-white/15 focus:border-[#B79A67] px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors outline-none resize-y"
                        placeholder="Provide a brief overview of your trademark registration details, affected URLs, or intellectual property inquiry."
                      />
                      {fieldErrors.message && (
                        <p
                          id="message-error"
                          className="mt-1.5 text-xs text-amber-300"
                        >
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Required Acknowledgment */}
                    <div className="pt-1">
                      <label className="flex items-start gap-3.5 cursor-pointer">
                        <input
                          id="acknowledgment"
                          name="acknowledgment"
                          type="checkbox"
                          checked={form.acknowledgment}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.acknowledgment)}
                          aria-describedby={
                            fieldErrors.acknowledgment
                              ? "acknowledgment-error"
                              : undefined
                          }
                          className="mt-1 h-4 w-4 shrink-0 accent-[#B79A67] bg-[#091727] border border-white/30"
                        />
                        <span className="text-xs leading-relaxed text-white/75">
                          {contact.acknowledgmentText}
                        </span>
                      </label>
                      {fieldErrors.acknowledgment && (
                        <p
                          id="acknowledgment-error"
                          className="mt-1.5 text-xs text-amber-300"
                        >
                          {fieldErrors.acknowledgment}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#B79A67] text-[#091727] font-ui text-xs font-semibold uppercase tracking-[0.22em] border border-[#B79A67] hover:bg-[#D1BA91] hover:border-[#D1BA91] disabled:opacity-65 disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2
                              className="w-4 h-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Transmitting Inquiry</span>
                          </>
                        ) : (
                          <span>Submit Inquiry</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
