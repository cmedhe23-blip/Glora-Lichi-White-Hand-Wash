export interface SectionPaletteStop {
  sectionId: string;
  bg: string;
  tone: "dark" | "light";
}

export const STORY_PALETTE_STOPS: SectionPaletteStop[] = [
  { sectionId: "brand-story", bg: "#421F22", tone: "dark" },
  { sectionId: "lichi-experience", bg: "#2B0D18", tone: "dark" },
  { sectionId: "benefits", bg: "#F9E6ED", tone: "light" },
  { sectionId: "ingredients", bg: "#FFF9F3", tone: "light" },
  { sectionId: "how-to-use", bg: "#F7EEE8", tone: "light" },
  { sectionId: "studio", bg: "#F7EEE8", tone: "light" },
  { sectionId: "ending", bg: "#FFF9F3", tone: "light" },
];
