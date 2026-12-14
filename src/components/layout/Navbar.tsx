"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NAV_LINKS, PRODUCT_INFO } from "@/data/product";
import { productAssets } from "@/data/productAssets";
import { useSmoothScroll } from "./SmoothScroll";

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-tone]")
    );

    const checkSurfaceUnderHeader = () => {
      rafId = 0;
      const isScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const probeY = 42;
      let detected: "dark" | "light" = "dark";

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const heroBright = sec.getAttribute("data-hero-bright") === "true";
          const storyTone = sec.getAttribute("data-story-tone");
          const baseTone = sec.getAttribute("data-nav-tone");
          if (heroBright || storyTone === "light" || (!storyTone && baseTone === "light")) {
            detected = "light";
          } else {
            detected = "dark";
          }
        }
      }

      setTone((prev) => (prev === detected ? prev : detected));
    };

    const scheduleCheck = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkSurfaceUnderHeader);
      }
    };

    checkSurfaceUnderHeader();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isLightSurface = tone === "light";

  const handleNavClick = (targetId: string) => {
    setMenuOpen(false);
    if (targetId === "experience") {
      scrollTo(0);
    } else {
      scrollTo(`#${targetId}`);
    }
  };

  return (
    <>
      <header
        data-protected-header="true"
        className={`fixed top-0 left-0 right-0 z-40 pt-safe transition-colors duration-400 ${
          isLightSurface
            ? `text-deep-burgundy ${
                scrolled
                  ? "bg-pearl-white/80 backdrop-blur-md border-b border-deep-burgundy/10"
                  : "bg-gradient-to-b from-pearl-white/60 to-transparent"
              }`
            : `text-pearl-white ${
                scrolled
                  ? "bg-midnight-burgundy/65 backdrop-blur-md border-b border-champagne/15"
                  : "bg-gradient-to-b from-midnight-burgundy/60 to-transparent"
              }`
        }`}
      >
        <div className="mx-auto flex h-[var(--header-height)] max-w-[1520px] items-center justify-between px-[6vw] lg:px-[7vw]">
          {/* Left: Original Glora Logo */}
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("experience");
            }}
            aria-label={`${PRODUCT_INFO.brand} Home`}
            className="group relative flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-champagne rounded-[2px]"
          >
            <span className="relative block h-10 w-14 sm:h-11 sm:w-16">
              <Image
                src={productAssets.logo}
                alt="Glora®"
                fill
                sizes="64px"
                priority
                className={`object-contain transition-all duration-400 ${
                  isLightSurface ? "brightness-95" : "brightness-0 invert"
                }`}
              />
            </span>
          </a>

          {/* Center: Desktop Anchor Navigation (14-15px readable luxury tracking) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.targetId}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.targetId);
                }}
                className={`relative text-sm uppercase tracking-[0.16em] font-medium transition-opacity duration-300 hover:opacity-70 py-1.5 ${
                  isLightSurface ? "text-deep-burgundy" : "text-pearl-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Explore Product + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("studio");
              }}
              className={`hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[2px] border text-sm uppercase tracking-[0.14em] font-medium transition-colors duration-300 ${
                isLightSurface
                  ? "border-deep-burgundy/40 text-deep-burgundy hover:bg-deep-burgundy hover:text-pearl-white"
                  : "border-champagne/60 text-pearl-white hover:bg-pearl-white hover:text-midnight-burgundy"
              }`}
            >
              <span>Explore Product</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="glora-mobile-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`lg:hidden flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-[2px] border transition-colors ${
                isLightSurface
                  ? "border-deep-burgundy/35 text-deep-burgundy"
                  : "border-champagne/45 text-pearl-white"
              }`}
            >
              <span
                className={`block h-[1px] w-5 bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1px] w-5 bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      <div
        id="glora-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-midnight-burgundy/95 backdrop-blur-md"
          onClick={() => setMenuOpen(false)}
        />
        <div className="relative z-10 flex h-full flex-col justify-between px-7 py-8 pt-safe pb-safe">
          <div className="flex items-center justify-between">
            <span className="relative block h-11 w-16">
              <Image
                src={productAssets.logo}
                alt="Glora®"
                fill
                sizes="64px"
                className="object-contain brightness-0 invert"
              />
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="px-3.5 py-2 text-xs uppercase tracking-[0.2em] text-champagne border border-champagne/40 rounded-[2px]"
            >
              Close
            </button>
          </div>

          <nav className="flex flex-col gap-6" aria-label="Mobile links">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.targetId}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.targetId);
                }}
                className="group flex items-baseline gap-4 border-b border-champagne/15 pb-4 text-pearl-white"
              >
                <span className="text-xs tracking-[0.2em] text-champagne/80">
                  0{idx + 1}
                </span>
                <span className="font-serif text-3xl tracking-tight group-hover:italic">
                  {item.label}
                </span>
              </a>
            ))}
            <a
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("studio");
              }}
              className="mt-2 inline-flex items-center justify-center border border-champagne/60 px-6 py-4 text-sm uppercase tracking-[0.2em] text-pearl-white"
            >
              Explore Product
            </a>
          </nav>

          <div className="text-xs text-champagne/75 tracking-[0.18em] uppercase">
            {PRODUCT_INFO.shortName} · {PRODUCT_INFO.volume}
          </div>
        </div>
      </div>
    </>
  );
}
