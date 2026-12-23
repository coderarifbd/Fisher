import type { Metadata, Viewport } from "next";
import {
  Libre_Baskerville,
  Cormorant_Garamond,
  Inter,
  Manrope,
} from "next/font/google";
import { firmConfig } from "@/config/firm";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.tampaiplaw.com";

export const viewport: Viewport = {
  themeColor: "#091727",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: firmConfig.seo.title,
  description: firmConfig.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${firmConfig.brandName} — ${firmConfig.secondaryBrandName}`,
    title: firmConfig.seo.title,
    description: firmConfig.seo.description,
    images: [
      {
        url: "/images/hero-architecture.jpg",
        width: 1600,
        height: 900,
        alt: "Fisher Intellectual Property Law — A. W. Fisher, III P.A.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: firmConfig.seo.title,
    description: firmConfig.seo.description,
    images: ["/images/hero-architecture.jpg"],
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

function buildLegalServiceSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: firmConfig.legalEntity,
    alternateName: `${firmConfig.brandName} — ${firmConfig.secondaryBrandName}`,
    description: firmConfig.seo.description,
    url: siteUrl,
    email: firmConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: firmConfig.contact.mailingAddress.line1,
      addressLocality: firmConfig.contact.mailingAddress.city,
      addressRegion: firmConfig.contact.mailingAddress.state,
      postalCode: firmConfig.contact.mailingAddress.postalCode,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "State",
      name: "Florida",
    },
    founder: {
      "@type": "Person",
      name: firmConfig.attorney.fullName,
      jobTitle: firmConfig.attorney.title,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: `${firmConfig.attorney.education.institution}, ${firmConfig.attorney.education.school}`,
      },
      sameAs: firmConfig.attorney.barProfileUrl,
    },
    knowsAbout: [
      "Intellectual Property Law",
      "Trademark Protection",
      "Trademark Infringement",
      "Anti-Counterfeiting",
      "Digital Brand Protection",
      "Domain Name Disputes",
      "Copyright Protection",
    ],
  };

  if (firmConfig.contact.telephone.trim().length > 0) {
    schema.telephone = firmConfig.contact.telephone.trim();
  }

  return schema;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const legalServiceJsonLd = buildLegalServiceSchema();

  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${cormorantGaramond.variable} ${inter.variable} ${manrope.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(legalServiceJsonLd),
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#B79A67] selection:text-[#091727]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#091727] focus:text-white focus:px-5 focus:py-3 focus:border focus:border-[#B79A67] focus:text-sm focus:tracking-wide"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
