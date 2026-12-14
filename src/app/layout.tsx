import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { productAssets } from "@/data/productAssets";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://glora-elegance.vercel.app"
  ),
  title: "Glora® — Lichi White Hand Wash | The Essence of Elegance",
  description:
    "Discover Glora Lichi White Hand Wash (250 ml) — Soft Hands. Healthy Skin. A refreshing Lichi fragrance with a moisturizing, gentle, pH-balanced formula.",
  keywords: [
    "Glora",
    "Glora Lichi White Hand Wash",
    "Lichi Hand Wash",
    "Soft Hands Healthy Skin",
    "250 ml Hand Wash",
    "Moisturizing Hand Wash",
  ],
  openGraph: {
    type: "website",
    title: "Glora® — Lichi White Hand Wash | The Essence of Elegance",
    description:
      "Soft Hands. Healthy Skin. Explore the cinematic launch experience of Glora Lichi White Hand Wash (250 ml).",
    images: [
      {
        url: productAssets.lifestyle,
        width: 1024,
        height: 1536,
        alt: "Glora Lichi White Hand Wash 250 ml studio showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glora® — Lichi White Hand Wash",
    description:
      "Soft Hands. Healthy Skin. Refreshing Lichi fragrance for your everyday hand-washing ritual.",
    images: [productAssets.lifestyle],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#19090D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-midnight-burgundy text-pearl-white antialiased">
        {children}
      </body>
    </html>
  );
}
