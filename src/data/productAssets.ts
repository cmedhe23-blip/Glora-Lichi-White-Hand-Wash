export const productAssets = {
  main: "/images/products/glora-product-main.webp",
  front: "/images/products/glora-product-front.webp",
  back: "/images/products/glora-product-back.webp",
  lifestyle: "/images/glora-lifestyle-studio.webp",
  logo: "/images/glora-lotus-logo.webp",
  finalBackdrop: "/images/glora-final-backdrop.webp",
  pumpCloseup: "/images/pump-closeup.webp",
  lycheeScene: "/images/lychee-scene.webp",
} as const;

/** Normalized pixel geometry shared by main, front, and back WebPs */
export const PRODUCT_ASSET_DIMENSIONS = {
  width: 620,
  height: 1524,
  aspectRatio: 620 / 1524,
} as const;
