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

// Copy source: CanCraft-SEO-Phase-2.1/05-contract-manufacturing.md — VERIFIED/GENERAL statements
// plus the approved contract manufacturing and co-packing positioning. Held and omitted: production
// setup (line speed), "What can be included" (service scope), sample and dispatch steps,
// the sourcing FAQ, the per-project scope sentence, carbonated non-caffeinated scope, and the link to
// the (held) contract manufacturing guide.
// SEO Phase 2 (2026-12-02): title, H1 and three sections of GENERAL buyer guidance added (definitions,
// what to prepare, questions to ask any manufacturer). They make no new statement about CanCraft; every
// held item above is still omitted.
// Offer update (2026-12-04): can sizes (Growth OS fact A7) and trial batches (A12) added after Gaurav
// confirmed them on 2026-12-03. Still omitted: which beverage runs in which size (B9), minimum order (B5),
// lead time (B6), line speed (B2), regulatory support and who carries out each service (B11).
export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Beverage Contract Manufacturing & Co-Packing in India | CanCraft",
  description:
    "Contract manufacturing, co-packing and third-party production for beverage brands with their own formulation. FSSAI-licensed production in Hapur, Uttar Pradesh.",
  path: "/contract-manufacturing",
});

export default function ContractManufacturingPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contract Manufacturing", path: "/contract-manufacturing" },
        ]}
      />
      <ServiceJsonLd
        name="Beverage contract manufacturing and co-packing"
        serviceType="Beverage contract manufacturing"
        path="/contract-manufacturing"
      />
      <PageHero
        eyebrow="Contract Manufacturing"
        title="Beverage contract manufacturing and co-packing in India"
        supporting="You have the formulation. We produce it. CanCraft Beverages LLP offers contract manufacturing and co-packing from its FSSAI-licensed facility in Hapur, Uttar Pradesh."
        actions={<HeroCtas primary="contract" />}
      />

      <ContentSection title="Who contract manufacturing is for">
        <BulletList
          items={[
            "Brands with a tested recipe that need production capacity",
            "Brands moving production from another manufacturer",
            "Companies extending an existing beverage range",
          ]}
        />
      </ContentSection>

      <ContentSection title="Contract manufacturing, co-packing and third-party manufacturing" tone="paper-alt">
        <p>
          These terms overlap. <strong className="font-medium text-ink-950">Contract manufacturing</strong>{" "}
          means producing your beverage to your specification.{" "}
          <strong className="font-medium text-ink-950">Co-packing</strong> usually means filling and
          packing a beverage the brand has formulated.{" "}
          <strong className="font-medium text-ink-950">Third-party manufacturing</strong> is the common
          Indian term for the same arrangement.
        </p>
        <p>
          In every version the brand owns the product and sells it; the manufacturer makes it to an
          agreed specification. What differs is how much of the work the manufacturer takes on beyond
          production, so it is worth agreeing that scope in writing before the first run. If you do
          not have a finished recipe yet, <TextLink href="/private-label">private label</TextLink> is
          usually the better fit.
        </p>
      </ContentSection>

      <ContentSection title="What we can produce">
        <LicensedCategoryList />
        <p>
          <TextLink href="/beverages/carbonated">Carbonated beverages</TextLink> ·{" "}
          <TextLink href="/beverages/non-carbonated">Non-carbonated beverages</TextLink>
        </p>
        <p>Our line fills cans in four sizes: {CAN_SIZES_TEXT}.</p>
      </ContentSection>

      <ContentSection title="How it works" tone="paper-alt">
        <ProjectSteps
          steps={[
            {
              title: "Share your formulation",
              body: "and product specification (under NDA if you prefer).",
            },
            { title: "Feasibility review", body: "against our licensed categories and production setup." },
            { title: "Trial batch", body: "you can check the product before a full production run." },
            { title: "Production", body: "in Hapur, Uttar Pradesh." },
          ]}
        />
      </ContentSection>

      <ContentSection title="What to prepare before you enquire">
        <p>
          Your formulation or full ingredient list, the target pack and volume, label status, launch
          date and sales channel.
        </p>
        <p>The more of this you can share, the faster a manufacturer can tell you whether it can make your beverage:</p>
        <BulletList
          items={[
            "Formulation: the recipe or full ingredient list, with quantities if you have them",
            "Product type: carbonated or still, and whether it contains caffeine",
            "Pack: the can or bottle size you have in mind, and how many units per case",
            "Volume: what you expect to order for the first run and over the following months",
            "Label: whether your artwork and label text are ready, or still being designed",
            "Timing and channel: your planned launch date and where you will sell",
          ]}
        />
      </ContentSection>

      <ContentSection title="Questions to ask any contract manufacturer" tone="paper-alt">
        <p>
          Whoever you work with, these questions help you compare manufacturers and avoid surprises
          later:
        </p>
        <BulletList
          items={[
            "Which beverage categories does your FSSAI licence cover, and does it cover mine?",
            "Which pack formats and sizes can you fill?",
            "Who owns the formulation, and is that written into the agreement?",
            "Will you sign a confidentiality agreement before I share my recipe?",
            "What is the minimum run, and how far ahead do I need to book production?",
            "Which documents will you need from me, and which will you provide?",
          ]}
        />
        <p>
          For more on formulation ownership, read{" "}
          <TextLink href="/resources/private-label-vs-contract-manufacturing">
            Private Label vs Contract Manufacturing
          </TextLink>
          .
        </p>
      </ContentSection>

      <ContentSection title="Contract manufacturing or private label?">
        <p>
          Want a beverage made under your own brand? See{" "}
          <TextLink href="/private-label">private label manufacturing</TextLink>, or read{" "}
          <TextLink href="/resources/private-label-vs-contract-manufacturing">
            Private Label vs Contract Manufacturing
          </TextLink>
          .
        </p>
      </ContentSection>

      <ContentSection title="Frequently asked questions" tone="paper-alt">
        <FaqList
          items={[
            {
              q: "What is third-party beverage manufacturing?",
              a: "It is the common Indian term for having another company produce your beverage to your specification, under your brand. It means the same as contract manufacturing.",
            },
            {
              q: "What's the difference between co-packing and contract manufacturing?",
              a: "Co-packing usually covers filling and packing a brand's own formulation. Contract manufacturing can include more of the production process.",
            },
            {
              q: "Can you produce my existing formulation?",
              a: "Yes, if it falls within our licensed categories and passes a feasibility review.",
            },
            {
              q: "Is your facility FSSAI licensed?",
              a: "Yes. CanCraft Beverages LLP holds an FSSAI State licence for beverage manufacturing.",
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
              q: "What volumes can you handle?",
              a: "Share your planned volumes, and we'll confirm what's feasible.",
            },
            {
              q: "What information do you need to review my product?",
              a: "The details listed under \"What to prepare before you enquire\" above. You can send what you have through the project form and add the rest later.",
            },
          ]}
        />
        <p>
          <TextLink href="/start-your-project">Discuss Contract Manufacturing</TextLink>{" "}
          <span aria-hidden="true">→</span>
        </p>
      </ContentSection>

      <FinalCTA />
    </>
  );
}
