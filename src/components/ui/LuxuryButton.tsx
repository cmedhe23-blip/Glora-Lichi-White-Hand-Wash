"use client";

import React from "react";

interface LuxuryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "ivory" | "burgundy" | "champagne";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function LuxuryButton({
  children,
  onClick,
  href,
  variant = "ivory",
  className = "",
  type = "button",
  ariaLabel,
}: LuxuryButtonProps) {
  const styles =
    variant === "ivory"
      ? "border-champagne/60 text-pearl-white hover:bg-pearl-white hover:text-midnight-burgundy"
      : variant === "burgundy"
        ? "border-deep-burgundy/40 text-deep-burgundy hover:bg-deep-burgundy hover:text-pearl-white"
        : "border-champagne bg-champagne/15 text-pearl-white hover:bg-champagne hover:text-midnight-burgundy";

  const base = `group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-[2px] border text-xs uppercase tracking-[0.22em] font-medium transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne ${styles} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block h-[1px] w-4 bg-current transition-all duration-300 group-hover:w-7"
      />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        aria-label={ariaLabel}
        className={base}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={base}
    >
      {content}
    </button>
  );
}
