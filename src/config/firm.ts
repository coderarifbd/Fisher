export interface NavItem {
  label: string;
  href: string;
}

export const BAR_ADMISSION_DATE = {
  year: 1971,
  month: 6, // June (1-indexed)
  day: 4,
} as const;

/**
 * Dynamically calculates complete years elapsed since Arthur Whitfield Fisher III's
 * admission to The Florida Bar on June 4, 1971.
 */
export function getYearsSinceBarAdmission(referenceDate: Date = new Date()): number {
  const currentYear = referenceDate.getUTCFullYear();
  const currentMonth = referenceDate.getUTCMonth() + 1;
  const currentDay = referenceDate.getUTCDate();

  let years = currentYear - BAR_ADMISSION_DATE.year;
  if (
    currentMonth < BAR_ADMISSION_DATE.month ||
    (currentMonth === BAR_ADMISSION_DATE.month && currentDay < BAR_ADMISSION_DATE.day)
  ) {
    years -= 1;
  }

  return Math.max(0, years);
}

export const firmConfig = {
  brandName: "FISHER",
  secondaryBrandName: "INTELLECTUAL PROPERTY LAW",
  legalEntity: "A. W. Fisher, III P.A.",
  jurisdiction: "Florida",
  country: "United States",
  seo: {
    title: "Fisher Intellectual Property Law | Florida Trademark Attorney",
    description:
      "Florida intellectual property counsel for trademark protection, brand protection, online infringement and intellectual property matters.",
  },
  navigation: [
    { label: "The Firm", href: "#the-firm" },
    { label: "Practice Areas", href: "#practice-areas" },
    { label: "Brand Protection", href: "#brand-protection" },
    { label: "Attorney", href: "#attorney" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],
  primaryCta: {
    label: "Contact the Firm",
    href: "#contact",
  },
  attorney: {
    fullName: "Arthur Whitfield Fisher III",
    shortName: "Arthur W. Fisher III",
    title: "Attorney at Law",
    practiceSubtitle: "Intellectual Property",
    barNumber: "133689",
    barAdmissionIso: "1971-06-04",
    barAdmissionYear: 1971,
    barAdmissionDisplay: "June 4, 1971",
    barProfileUrl: "https://www.floridabar.org/mybarprofile/133689",
    /**
     * Populate only after directly confirming current good-standing and eligibility
     * via the official Florida Bar directory.
     */
    barStandingVerified: false,
    barStandingText: "",
    /**
     * Supply an authentic, attorney-approved portrait path (e.g., "/images/arthur-fisher.jpg").
     * When null, a refined typographic plate with the firm monogram is displayed.
     */
    portraitSrc: null as string | null,
    education: {
      institution: "American University",
      school: "Washington College of Law",
      graduationYear: "Class of 1971",
    },
    biography: [
      "Arthur Whitfield Fisher III is a Florida attorney admitted to practice in 1971. His professional background spans more than five decades since admission, with a practice encompassing intellectual property, trademark, patent and copyright matters.",
      "He earned his law degree from American University, Washington College of Law, in 1971.",
      "His approach emphasizes legal precision, individual attention and the careful evaluation of each client's intellectual property concerns.",
    ],
  },
  about: {
    eyebrow: "THE FIRM",
    headlineLine1: "Decades of Experience.",
    headlineLine2: "A Focus on Intellectual Property.",
    paragraphs: [
      "A. W. Fisher, III P.A. is a Florida-based law practice focused on intellectual property and the protection of business identities.",
      "Arthur Whitfield Fisher III was admitted to The Florida Bar in 1971. His legal background encompasses trademarks, patents, copyrights and intellectual property matters.",
      "As commerce continues to evolve across digital platforms, businesses face increasingly complex challenges in protecting their names, products and reputations.",
      "The firm's approach emphasizes careful legal analysis, clear communication and practical strategies tailored to each client's circumstances.",
    ],
  },
  contact: {
    email: "firm@tampaiplaw.com",
    /**
     * Optional configuration field for a telephone number to be manually populated
     * only if authorized by the attorney. Remains completely hidden when empty.
     */
    telephone: "",
    mailingAddress: {
      label: "Mailing Address",
      recipient: "A. W. Fisher, III P.A.",
      line1: "PO Box 1219",
      city: "Dunnellon",
      state: "FL",
      postalCode: "34430-1219",
      cityStateZip: "Dunnellon, FL 34430-1219",
      country: "United States",
    },
    /**
     * Update with the firm's confirmed bona fide office city, town, or county
     * prior to public launch in accordance with Florida Bar advertising rules.
     */
    officeLocation: {
      confirmed: false,
      label: "Office Location",
      display: "State of Florida",
    },
    inquiryTypes: [
      "Trademark Protection",
      "Trademark Infringement",
      "Counterfeit Products",
      "E-commerce Infringement",
      "Social Media Infringement",
      "Domain Name Dispute",
      "Copyright Infringement",
      "General Legal Inquiry",
    ] as const,
    acknowledgmentText:
      "I understand that submitting this form does not establish an attorney-client relationship. I will not include confidential or sensitive information.",
  },
  legal: {
    footerDisclaimer:
      "The information provided on this website is for general informational purposes only and does not constitute legal advice. Accessing this website or contacting the firm does not establish an attorney-client relationship. Prior results do not guarantee a similar outcome.",
    trademarkDisclaimer:
      "All third-party trademarks and registered trademarks are the property of their respective owners.",
    platformDisclaimer:
      "Platform names and trademarks belong to their respective owners. Their inclusion identifies relevant online services and does not imply affiliation, endorsement or partnership.",
    attorneyAdvertisingNotice:
      "The hiring of a lawyer is an important decision that should not be based solely upon advertisements. Before you decide, ask the firm to send you free written information about qualifications and experience. Arthur Whitfield Fisher III is licensed to practice law in the State of Florida (Florida Bar No. 133689).",
  },
} as const;
