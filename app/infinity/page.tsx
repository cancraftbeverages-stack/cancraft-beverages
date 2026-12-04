import type { Metadata } from "next";
import { InfinityLanding } from "@/components/infinity/InfinityLanding";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

const base = pageMetadata({
  absoluteTitle: "INFINITY BOOST CLASSIC Energy Drink, 250 ml | CanCraft",
  description:
    "Meet INFINITY BOOST CLASSIC, the 250 ml energy drink in the blue and silver can from CanCraft Beverages LLP. See the can and enquire about distribution.",
  path: company.ownBrand.href,
  // Not in search or in app/sitemap.ts until release. To open it: remove this line and add the sitemap entry.
  noindex: true,
});

const shareImage = {
  url: "/media/infinity/infinity-share.jpg",
  width: 1200,
  height: 630,
  alt: "INFINITY BOOST: man on city steps holding up the blue and silver can",
};

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [shareImage] },
  twitter: { ...base.twitter, images: [shareImage] },
};

export default function InfinityPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "INFINITY", path: company.ownBrand.href }]} />
      <InfinityLanding />
    </>
  );
}
