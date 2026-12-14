export interface HeroChapter {
  id: string;
  number: string;
  title: string;
  startPct: number;
  endPct: number;
  startTime: string;
  endTime: string;
  sampleFrame: number;
  focalXPortrait: number;
}

export interface ProductBenefit {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** Anchor coordinates relative to the bottle silhouette box (0-100%) */
  anchorX: number;
  anchorY: number;
  calloutSide: "left" | "right";
  calloutOffsetY: number;
}

export interface IngredientItem {
  name: string;
  role: string;
  index: string;
}

export interface RitualStep {
  number: string;
  title: string;
  instruction: string;
}

export type StorySectionKey =
  | "brand"
  | "fragrance"
  | "benefits"
  | "ingredients"
  | "ritual";

export interface StoryAnchorReference {
  key: StorySectionKey;
  sectionId: string;
  label: string;
  fallbackXPct: number;
  fallbackYPct: number;
  heightVh: number;
  rotationDeg: number;
  textSide: "left" | "right" | "center";
}

export const PRODUCT_INFO = {
  brand: "Glora®",
  name: "Glora Lichi White Hand Wash",
  shortName: "Lichi White Hand Wash",
  aboutProduct: "Handwash",
  tagline: "Soft Hands. Healthy Skin.",
  volume: "250 ml",
  volumeLabel: "Net Volume: 250 ml",
  subTagline: "Stay Fresh Stay Healthy",
  backSummary:
    "Gentle yet effective hand wash with refreshing Lichi fragrance. Keeps your hands clean, soft and fresh all day long.",
} as const;

export const COMPANY_INFO = {
  companyName: "GLORA ENTERPRISES",
  manufacturedBy: "Glora Enterprises",
  aboutProduct: "Handwash",
  mrp: "120",
  batchNumber: "1",
  manufacturingDate: "11/11/2029",
  bestBefore: "24 Months From The Date Of Manufacturing",
  customerCareNumber: "6263184747",
  email: "gloraenterprises8@gmail.com",
  closingNote: "Thank you for choosing us.",
} as const;

export const TOTAL_HERO_FRAMES = 720;
export const HERO_FPS = 24;

export const HERO_CHAPTERS: HeroChapter[] = [
  {
    id: "the-mystery",
    number: "01",
    title: "The Mystery",
    startPct: 0,
    endPct: 0.15,
    startTime: "00:00",
    endTime: "00:04.5",
    sampleFrame: 1,
    focalXPortrait: 0.5,
  },
  {
    id: "the-grand-reveal",
    number: "02",
    title: "The Grand Reveal",
    startPct: 0.15,
    endPct: 0.25,
    startTime: "00:04.5",
    endTime: "00:07.5",
    sampleFrame: 145,
    focalXPortrait: 0.5,
  },
  {
    id: "the-lichi-experience",
    number: "03",
    title: "The Lichi Experience",
    startPct: 0.25,
    endPct: 0.45,
    startTime: "00:07.5",
    endTime: "00:13.5",
    sampleFrame: 240,
    focalXPortrait: 0.56,
  },
  {
    id: "product-elegance",
    number: "04",
    title: "Product Elegance",
    startPct: 0.45,
    endPct: 0.55,
    startTime: "00:13.5",
    endTime: "00:16.5",
    sampleFrame: 360,
    focalXPortrait: 0.5,
  },
  {
    id: "crafted-in-detail",
    number: "05",
    title: "Crafted in Detail",
    startPct: 0.55,
    endPct: 0.65,
    startTime: "00:16.5",
    endTime: "00:19.5",
    sampleFrame: 432,
    focalXPortrait: 0.54,
  },
  {
    id: "the-art-of-precision",
    number: "06",
    title: "The Art of Precision",
    startPct: 0.65,
    endPct: 0.85,
    startTime: "00:19.5",
    endTime: "00:25.5",
    sampleFrame: 530,
    focalXPortrait: 0.5,
  },
  {
    id: "the-signature-reveal",
    number: "07",
    title: "The Signature Reveal",
    startPct: 0.85,
    endPct: 1.0,
    startTime: "00:25.5",
    endTime: "00:30.0",
    sampleFrame: 720,
    focalXPortrait: 0.69,
  },
];

/** Exact measured bottle coordinates in frame-0720 (1280x720) */
export const FRAME_720_BOTTLE = {
  centerXPct: 70.82,
  centerYPct: 49.03,
  heightPct: 81.94,
} as const;

/**
 * Design reference targets for the coordinated storytelling stage.
 * Actual destination X/Y/height are resolved from measured [data-product-anchor] rects.
 */
export const STORY_ANCHORS: StoryAnchorReference[] = [
  {
    key: "brand",
    sectionId: "brand-story",
    label: "Brand Story",
    fallbackXPct: 74,
    fallbackYPct: 54,
    heightVh: 65,
    rotationDeg: 3,
    textSide: "left",
  },
  {
    key: "fragrance",
    sectionId: "lichi-experience",
    label: "Lichi Fragrance",
    fallbackXPct: 26,
    fallbackYPct: 54,
    heightVh: 63,
    rotationDeg: -3,
    textSide: "right",
  },
  {
    key: "benefits",
    sectionId: "benefits",
    label: "Benefits",
    fallbackXPct: 50,
    fallbackYPct: 59,
    heightVh: 55,
    rotationDeg: 0,
    textSide: "center",
  },
  {
    key: "ingredients",
    sectionId: "ingredients",
    label: "Ingredients",
    fallbackXPct: 74,
    fallbackYPct: 54,
    heightVh: 65,
    rotationDeg: 2,
    textSide: "left",
  },
  {
    key: "ritual",
    sectionId: "how-to-use",
    label: "How to Use",
    fallbackXPct: 26,
    fallbackYPct: 54,
    heightVh: 62,
    rotationDeg: -2,
    textSide: "right",
  },
];

export const ENDING_REFERENCE = {
  key: "ending" as const,
  sectionId: "ending",
  fallbackXPct: 72,
  fallbackYPct: 54,
  heightVh: 68,
  rotationDeg: 0,
};

export const PRODUCT_BENEFITS: ProductBenefit[] = [
  {
    id: "moisturizing-formula",
    title: "Moisturizing Formula",
    subtitle: "Silky Hydration",
    description:
      "Enriched with Glycerin to help keep hands soft, supple, and comfortably hydrated after every wash.",
    anchorX: 16,
    anchorY: 68,
    calloutSide: "left",
    calloutOffsetY: 0,
  },
  {
    id: "gentle-on-skin",
    title: "Gentle on Skin",
    subtitle: "Everyday Comfort",
    description:
      "A mild cleansing lather crafted for frequent daily hand washing without leaving skin feeling stripped.",
    anchorX: 84,
    anchorY: 36,
    calloutSide: "right",
    calloutOffsetY: 0,
  },
  {
    id: "ph-balanced",
    title: "pH Balanced",
    subtitle: "Skin Harmony",
    description:
      "Thoughtfully balanced with Citric Acid to cleanse cleanly while respecting your skin's natural balance.",
    anchorX: 84,
    anchorY: 74,
    calloutSide: "right",
    calloutOffsetY: 0,
  },
];

export const APPROVED_INGREDIENTS: IngredientItem[] = [
  { index: "01", name: "SLES", role: "Cleansing surfactant for rich, silky lather" },
  { index: "02", name: "CAPB", role: "Mild amphoteric co-surfactant for creamy foam" },
  { index: "03", name: "Glycerin", role: "Humectant supporting soft, hydrated hands" },
  { index: "04", name: "Fragrance", role: "Delicate, refreshing Lichi aromatic signature" },
  { index: "05", name: "Colour", role: "Soft pearlescent rose-blush radiance" },
  { index: "06", name: "Preservative", role: "Maintains formula purity and freshness" },
  { index: "07", name: "Citric Acid", role: "Precision pH balance for daily skin comfort" },
  { index: "08", name: "Aqua", role: "Pure aqueous base uniting the formulation" },
];

export const DAILY_RITUAL_STEPS: RitualStep[] = [
  {
    number: "01",
    title: "Pump",
    instruction: "Dispense a small amount of hand wash.",
  },
  {
    number: "02",
    title: "Lather",
    instruction: "Rub your hands together to create a lather.",
  },
  {
    number: "03",
    title: "Rinse",
    instruction: "Rinse thoroughly with clean water.",
  },
];

export const NAV_LINKS = [
  { label: "Experience", href: "#experience", targetId: "experience" },
  { label: "Benefits", href: "#benefits", targetId: "benefits" },
  { label: "Ingredients", href: "#ingredients", targetId: "ingredients" },
  { label: "How to Use", href: "#how-to-use", targetId: "how-to-use" },
] as const;
