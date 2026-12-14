"use client";

import { useCallback, useState } from "react";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { StoryStage } from "@/components/StoryStage";
import { StudioSection } from "@/components/sections/StudioSection";
import { SignatureEnding } from "@/components/sections/SignatureEnding";
import { CollisionDebugger } from "@/components/debug/CollisionDebugger";

export function GloraExperience() {
  const [handoffReady, setHandoffReady] = useState(false);
  const [activeBenefitId, setActiveBenefitId] = useState<string | null>(null);

  const handleHandoffChange = useCallback((active: boolean) => {
    setHandoffReady(active);
  }, []);

  const handleSelectBenefit = useCallback((id: string | null) => {
    setActiveBenefitId(id);
  }, []);

  return (
    <SmoothScroll>
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* Scroll-Controlled 720-Frame Cinematic Hero */}
        <CinematicHero onHandoffActiveChange={handleHandoffChange} />

        {/* Coordinated Master Storytelling Stage (Brand -> Fragrance -> Benefits -> Ingredients -> Ritual) */}
        <StoryStage
          handoffReady={handoffReady}
          activeBenefitId={activeBenefitId}
          onSelectBenefit={handleSelectBenefit}
        />

        {/* Dedicated Product Studio & Verified Photography Inspection */}
        <StudioSection />

        {/* Natural Scrolling Signature Finale above Footer */}
        <SignatureEnding />
      </main>

      <Footer />
      <CollisionDebugger />
    </SmoothScroll>
  );
}
