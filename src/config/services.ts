export type ServiceIconKey =
  | "trademark-protection"
  | "trademark-infringement"
  | "anti-counterfeiting"
  | "digital-brand-protection"
  | "domain-disputes"
  | "copyright-protection";

export interface PracticeAreaItem {
  number: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export const practiceAreasConfig = {
  eyebrow: "OUR EXPERTISE",
  headline: "Protecting Your Intellectual Property.",
  items: [
    {
      number: "01",
      title: "Trademark Protection",
      description:
        "Legal guidance concerning trademark rights, brand identity, trademark registration and the protection of distinctive commercial assets.",
      icon: "trademark-protection",
    },
    {
      number: "02",
      title: "Trademark Infringement",
      description:
        "Assessment of potentially unauthorized trademark use, confusingly similar branding and other conduct that may infringe established intellectual property rights.",
      icon: "trademark-infringement",
    },
    {
      number: "03",
      title: "Anti-Counterfeiting",
      description:
        "Legal assistance addressing suspected counterfeit products, unauthorized commercial activity and misuse of protected brand assets.",
      icon: "anti-counterfeiting",
    },
    {
      number: "04",
      title: "Digital Brand Protection",
      description:
        "Review of online stores, advertisements, social media accounts and digital content involving potential intellectual property violations.",
      icon: "digital-brand-protection",
    },
    {
      number: "05",
      title: "Domain Name Disputes",
      description:
        "Legal analysis of potentially infringing domain names, cybersquatting and available domain name dispute resolution procedures.",
      icon: "domain-disputes",
    },
    {
      number: "06",
      title: "Copyright Protection",
      description:
        "Assistance with unauthorized reproduction and distribution of protected photographs, creative materials, product content and other copyrighted works.",
      icon: "copyright-protection",
    },
  ] as PracticeAreaItem[],
};
