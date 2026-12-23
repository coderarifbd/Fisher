import React from "react";

interface BrandLogoProps {
  variant?: "horizontal-white" | "horizontal-navy" | "horizontal-gold" | "monogram-gold" | "monogram-white" | "monogram-navy";
  className?: string;
}

export function FisherMonogram({
  tone = "gold",
  className = "w-10 h-10",
}: {
  tone?: "gold" | "white" | "navy" | "white-gold";
  className?: string;
}) {
  const outerStroke =
    tone === "navy" ? "#091727" : tone === "white" ? "#FFFFFF" : "#B79A67";
  const innerStroke =
    tone === "white" ? "#FFFFFF" : "#B79A67";
  const letterFill =
    tone === "navy"
      ? "#091727"
      : tone === "gold"
        ? "#B79A67"
        : "#FFFFFF";
  const accentStroke = tone === "white" ? "#FFFFFF" : "#B79A67";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" stroke={outerStroke} strokeWidth="1.5" />
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        stroke={innerStroke}
        strokeWidth="0.7"
        strokeOpacity={tone === "navy" ? "0.9" : "0.52"}
      />
      <path
        d="M18 16H46V22.5H44.3C43.7 19.4 42.3 18.2 38.8 18.2H27.2V30.8H35.8C38.4 30.8 39.5 29.8 40 27.4H41.6V36.4H40C39.5 34 38.4 33 35.8 33H27.2V44.4C27.2 46.2 28 46.8 31.2 47V48.5H18V47C21.2 46.8 22 46.2 22 44.4V20.1C22 18.3 21.2 17.7 18 17.5V16Z"
        fill={letterFill}
      />
      <line
        x1="27.2"
        y1="48.5"
        x2="46"
        y2="48.5"
        stroke={accentStroke}
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export function BrandLogo({
  variant = "horizontal-white",
  className = "",
}: BrandLogoProps) {
  if (variant === "monogram-gold") {
    return <FisherMonogram tone="gold" className={className || "w-12 h-12"} />;
  }
  if (variant === "monogram-white") {
    return <FisherMonogram tone="white" className={className || "w-12 h-12"} />;
  }
  if (variant === "monogram-navy") {
    return <FisherMonogram tone="navy" className={className || "w-12 h-12"} />;
  }

  const isNavy = variant === "horizontal-navy";
  const isGold = variant === "horizontal-gold";

  const titleColor = isNavy
    ? "text-[#091727]"
    : isGold
      ? "text-[#B79A67]"
      : "text-white";
  const subtitleColor = isGold ? "text-[#D1BA91]" : "text-[#B79A67]";
  const monogramTone = isNavy ? "navy" : isGold ? "gold" : "white-gold";

  return (
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <FisherMonogram tone={monogramTone} className="w-10 h-10 shrink-0" />
      <span
        className="h-8 w-px bg-[#B79A67]/45 shrink-0"
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.15rem] sm:text-[1.25rem] tracking-[0.28em] font-normal ${titleColor}`}
        >
          FISHER
        </span>
        <span
          className={`mt-1.5 font-ui text-[0.58rem] sm:text-[0.62rem] tracking-[0.24em] font-medium uppercase ${subtitleColor}`}
        >
          Intellectual Property Law
        </span>
      </span>
    </span>
  );
}
