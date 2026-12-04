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
  ProjectSteps,
  TextLink,
} from "@/components/marketing/ContentBlocks";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { pageMetadata } from "@/lib/seo";

// Copy source: CanCraft-SEO-Phase-2.1/04-private-label.md — VERIFIED/GENERAL statements plus the
// approved private-label positioning. Held and omitted: "Two ways to start" (engagement models),
// formulation/sample and dispatch steps, "What you own and decide"
// (labelling review), formulation-development and ownership FAQs, carbonated non-caffeinated scope.
// SEO Phase 2 (2026-12-02): two sections of GENERAL buyer guidance added (private label vs white label
// vs contract manufacturing; what to have ready) and one general FAQ. They make no new statement about
// CanCraft; every held item above is still omitted.
// Offer update (2026-12-04): can sizes (Growth OS fact A7) and trial batches (A12) added after Gaurav
// confirmed them on 2026-12-03. Still omitted: which beverage runs in which size (B9), minimum order (B5),
// lead time (B6), line speed (B2), regulatory support and who carries out each service (B11).
export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Private Label Beverage Manufacturer in India | CanCraft",
  description:
    "Launch your own beverage brand with an FSSAI-licensed manufacturer in Hapur, Uttar Pradesh. Private label carbonated and non-carbonated beverages.",
  path: "/private-label",
});

export default function PrivateLabelPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Private Label", path: "/private-label" },
        ]}
      />
      <ServiceJsonLd
        name="Private label beverage manufacturing"
        serviceType="Private label beverage manufacturing"
        path="/private-label"
      />
      <PageHero
        eyebrow="Private Label"
        title="Private label beverage manufacturing in India"
        supporting="Your brand, your beverage, made by CanCraft. CanCraft Beverages LLP is an FSSAI-licensed beverage manufacturer in Hapur, Uttar Pradesh. We offer private label manufacturing for businesses that want to sell a beverage under their own brand name."
        actions={<HeroCtas primary="privateLabel" />}
      />

      <ContentSection title="Who private label is for">
        <BulletList
          items={[
            "Entrepreneurs launching their first beverage brand",
            "Restaurants, cafés, gyms, retailers and distributors that want a drink under their own label",
            "Established food or FMCG brands adding a beverage line",
          ]}
        />
      </ContentSection>

      <ContentSection title="Beverages you can launch under your brand" tone="paper-alt">
        <LicensedCategoryList />
        <p>
          <TextLink href="/beverages/carbonated">Carbonated beverages</TextLink> ·{" "}
          <TextLink href="/beverages/non-carbonated">Non-carbonated beverages</TextLink>
        </p>
        <p>Our line fills cans in four sizes: {CAN_SIZES_TEXT}.</p>
      </ContentSection>

      <ContentSection title="How a private label project runs">
        <ProjectSteps
          steps={[
            {
              title: "Brief",
              body: "your category, concept or formulation, target volumes, launch timing and sales channel.",
            },
            {
              title: "Feasibility review",
              body: "against our licensed categories and production setup.",
            },
            {
              title: "Trial batch",
              body: "you can test the product before a full production run.",
            },
            {
              title: "Production",
              body: "at our FSSAI-licensed facility in Hapur, Uttar Pradesh.",
            },
          ]}
        />
      </ContentSection>

      <ContentSection title="Before you start: what to have ready" tone="paper-alt">
        <p>
          You do not need everything on day one, but a clear brief makes the first conversation much
          more useful:
        </p>
        <BulletList
          items={[
            "The beverage: category, flavour direction and who it is for",
            "Your brand: name, positioning and whether label artwork exists yet",
            "The pack: the can or bottle size you have in mind",
            "Volume: what you expect to sell in the first months",
            "Price and channel: your target retail price and where you will sell",
            "Timing: when you want to launch",
          ]}
        />
      </ContentSection>

      <ContentSection title="Private label, white label and contract manufacturing">
        <p>
          <strong className="font-medium text-ink-950">Private label</strong> means a manufacturer
          produces a beverage that you sell under your own brand.{" "}
          <strong className="font-medium text-ink-950">White label</strong> usually means an existing
          product that several brands sell with their own labels, with little or no change to the
          drink itself. <strong className="font-medium text-ink-950">Contract manufacturing</strong>{" "}
          means a manufacturer produces your own tested formulation to your specification.
        </p>
        <p>
          If you already have a tested formulation and only need production,{" "}
          <TextLink href="/contract-manufacturing">contract manufacturing</TextLink> may suit you
          better. Read{" "}
          <TextLink href="/resources/private-label-vs-contract-manufacturing">
            Private Label vs Contract Manufacturing
          </TextLink>{" "}
          for a side-by-side comparison.
        </p>
      </ContentSection>

      <ContentSection title="Frequently asked questions" tone="paper-alt">
        <FaqList
          items={[
            {
              q: "What is private label beverage manufacturing?",
              a: "A manufacturer produces a beverage that is sold under another business's brand.",
            },
            {
              q: "What is the difference between private label and white label?",
              a: "White label usually means the same existing product sold by several brands under their own labels. Private label is a beverage made for one brand to sell under its own name.",
            },
            {
              q: "Which beverages can I launch under my brand?",
              a: "Carbonated caffeinated, non-carbonated caffeinated and non-carbonated water-based beverages are covered by our FSSAI licence.",
            },
            {
              q: "Which can sizes can you fill?",
              a: `${CAN_SIZES_TEXT}. The right size depends on your product, so tell us what you have in mind.`,
            },
            {
              q: "Can I start with a trial batch?",
              a: "Yes. We support trial batches, so you can check the product before you commit to a full production run.",
            },
            {
              q: "What volumes do you take on?",
              a: "Share your planned volumes in the project form, and we'll confirm what's feasible for your product.",
            },
            {
              q: "How long does it take?",
              a: "Timing depends on formulation, approvals and materials, and we agree a schedule for each project.",
            },
          ]}
        />
        <p>
          <TextLink href="/start-your-project">Discuss Private Label Manufacturing</TextLink>{" "}
          <span aria-hidden="true">→</span>
        </p>
      </ContentSection>

      <FinalCTA />
    </>
  );
}
