"use client";

export function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-3 text-pearl-white/85 select-none">
      <span className="text-[11px] uppercase tracking-[0.28em] text-champagne">
        Scroll to Discover
      </span>
      <span className="relative block h-10 w-[1px] overflow-hidden bg-champagne/25">
        <span className="absolute top-0 left-0 h-4 w-full animate-[bounce_2.2s_ease-in-out_infinite] bg-champagne" />
      </span>
    </div>
  );
}
