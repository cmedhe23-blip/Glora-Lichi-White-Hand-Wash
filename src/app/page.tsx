import { APPROVED_INGREDIENTS, PRODUCT_INFO } from "@/data/product";
import { productAssets } from "@/data/productAssets";
import { GloraExperience } from "@/components/GloraExperience";

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: PRODUCT_INFO.name,
  brand: {
    "@type": "Brand",
    name: "Glora",
  },
  description: `${PRODUCT_INFO.backSummary} ${PRODUCT_INFO.tagline} ${PRODUCT_INFO.volumeLabel}. Ingredients: ${APPROVED_INGREDIENTS.map((i) => i.name).join(", ")}.`,
  image: [
    productAssets.front,
    productAssets.back,
    productAssets.lifestyle,
  ],
  size: PRODUCT_INFO.volume,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <GloraExperience />
    </>
  );
}
