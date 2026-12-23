export interface PlatformEntry {
  id: string;
  name: string;
  /**
   * Path to an authentic, official platform icon asset (e.g., "/platforms/shopify.svg").
   * When null, the platform name is rendered in clean, neutral typography.
   */
  logoSrc: string | null;
}

export interface PlatformCategory {
  id: string;
  label: string;
  platforms: PlatformEntry[];
}

export const platformsConfig = {
  eyebrow: "DIGITAL BRAND PROTECTION",
  headlineLine1: "Protecting Brands Across",
  headlineLine2: "the Digital Landscape.",
  supportingCopy: [
    "Modern trademark protection extends beyond traditional channels. Online storefronts, social networks, advertising platforms and search engines introduce new challenges for intellectual property owners.",
    "The firm can advise clients on available reporting procedures, evidence requirements and appropriate legal responses to suspected infringement.",
  ],
  categories: [
    {
      id: "ecommerce",
      label: "E-COMMERCE",
      platforms: [
        { id: "shopify", name: "Shopify", logoSrc: "/platforms/shopify.svg" },
      ],
    },
    {
      id: "social-media",
      label: "SOCIAL MEDIA",
      platforms: [
        {
          id: "instagram",
          name: "Instagram",
          logoSrc: "/platforms/instagram.svg",
        },
        {
          id: "facebook",
          name: "Facebook",
          logoSrc: "/platforms/facebook.svg",
        },
        { id: "tiktok", name: "TikTok", logoSrc: "/platforms/tiktok.svg" },
        {
          id: "pinterest",
          name: "Pinterest",
          logoSrc: "/platforms/pinterest.svg",
        },
        {
          id: "snapchat",
          name: "Snapchat",
          logoSrc: "/platforms/snapchat.svg",
        },
      ],
    },
    {
      id: "search-digital-content",
      label: "SEARCH & DIGITAL CONTENT",
      platforms: [
        { id: "google", name: "Google", logoSrc: "/platforms/google.svg" },
        { id: "youtube", name: "YouTube", logoSrc: "/platforms/youtube.svg" },
      ],
    },
  ] as PlatformCategory[],
};
