import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { FinalCTA } from "@/components/marketing/FinalCTA";
import {
  BulletList,
  CAN_SIZES_TEXT,
  ContentSection,
  FaqList,
  HeroCtas,
  LicensedCategoryList,
  TextLink,
} from "@/components/marketing/ContentBlocks";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { pageMetadata } from "@/lib/seo";

// Copy source: CanCraft-SEO-Phase-2.1/02-capabilities.md, published under its own gate: service
// sections are held until service scope is confirmed, so only VERIFIED/GENERAL sections appear.
// Held and omitted: regulatory guidance, line speed, carbonated non-caffeinated scope.
// Offer update (2026-12-04): can sizes (Growth OS fact A7) and trial batches (A12), and the service list (A10), added after Gaurav
// confirmed them on 2026-12-03. Still omitted: which beverage runs in which size (B9), minimum order (B5),
// lead time (B6), line speed (B2), regulatory support and who carries out each service (B11).
export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Beverage Manufacturing Services in India | CanCraft",
  description:
    "FSSAI-licensed beverage manufacturing in Hapur, Uttar Pradesh. Cans from 185 ml to 500 ml, trial batches, formulation, sourcing, filling and packaging.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Capabilities", path: "/capabilities" },
        ]}
      />
      <PageHero
        eyebrow="Capabilities"
        title="Beverage manufacturing services"
        supporting="CanCraft Beverages LLP is licensed to manufacture non-alcoholic beverages at its facility in Hapur, Uttar Pradesh."
        actions={<HeroCtas />}
      />

      <ContentSection title="What our FSSAI licence covers">
        <p>Our FSSAI licence covers:</p>
        <LicensedCategoryList />
        <p>
          See <TextLink href="/beverages/carbonated">carbonated beverages</TextLink> and{" "}
          <TextLink href="/beverages/non-carbonated">non-carbonated beverages</TextLink>, or{" "}
          <TextLink href="/beverages">all beverages we manufacture</TextLink>.
        </p>
      </ContentSection>

      <ContentSection title="Can sizes" tone="paper-alt">
        <p>Our line fills cans in four sizes: {CAN_SIZES_TEXT}.</p>
        <p>
          The right size depends on your product. In the project form you can choose a size, or
          &ldquo;Not decided yet&rdquo;.
        </p>
      </ContentSection>

      <ContentSection title="Trial batches">
        <p>
          You can run a trial batch before a full production run, so you can taste and check the
          product before you commit to a larger order.
        </p>
      </ContentSection>

      <ContentSection title="Services you can ask for" tone="paper-alt">
        <BulletList
          items={[
            "Formulation and R&D",
            "Ingredient sourcing and can sourcing",
            "Filling, seaming and packaging",
            "Warehousing and logistics",
          ]}
        />
        <p>
          Tell us in the <TextLink href="/start-your-project">project form</TextLink> which of these
          you need.
        </p>
      </ContentSection>

      <ContentSection title="Private label or contract manufacturing?">
        <BulletList
          items={[
            <>
              <strong className="font-medium text-ink-950">Private label:</strong> we manufacture a
              beverage that you sell under your own brand.{" "}
              <TextLink href="/private-label">Private label beverage manufacturing</TextLink>
            </>,
            <>
              <strong className="font-medium text-ink-950">Contract manufacturing and co-packing:</strong>{" "}
              you bring a finished formulation, and we produce it.{" "}
              <TextLink href="/contract-manufacturing">Contract manufacturing and co-packing</TextLink>
            </>,
          ]}
        />
      </ContentSection>

      <ContentSection title="Frequently asked questions" tone="paper-alt">
        <FaqList
          items={[
            {
              q: "Which beverages can you manufacture?",
              a: "Our FSSAI licence covers carbonated caffeinated, non-carbonated caffeinated and non-carbonated water-based beverages. Each product is reviewed for feasibility.",
            },
            {
              q: "Which can sizes can you fill?",
              a: `${CAN_SIZES_TEXT}. The right size depends on your product, so tell us what you have in mind.`,
            },
            {
              q: "Can I start with a trial batch?",
              a: "Yes. We support trial batches before a full production run.",
            },
            {
              q: "Do you manufacture dairy-based drinks?",
              a: "No. Our licence covers beverages excluding dairy products.",
            },
            {
              q: "Is your facility FSSAI licensed?",
              a: "Yes. CanCraft Beverages LLP holds an FSSAI State licence for beverage manufacturing.",
            },
          ]}
        />
      </ContentSection>

      <FinalCTA />
    </>
  );
}
