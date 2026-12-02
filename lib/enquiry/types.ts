/**
 * Enquiry data model — kept structured and future-proof so a later phase
 * can route this payload into a CRM, database, or automated workflow
 * without changing its shape.
 */

import type { EnquiryAttribution } from "@/lib/attribution/attribution";

export type FormulationStatus =
  | "have-formulation"
  | "need-formulation"
  | "need-help-developing";

export type ProjectStage =
  | "idea"
  | "developing-formulation"
  | "ready-for-sampling"
  | "ready-for-production"
  | "existing-product";

export type CanSizeChoice = "185" | "250" | "330" | "500" | "not-decided";

export type LaunchTimeline =
  | "as-soon-as-possible"
  | "1-3-months"
  | "3-6-months"
  | "just-exploring";

/**
 * What the enquiry is about: making a beverage for the visitor's brand (private label, contract
 * manufacturing or co-packing), or buying / distributing CanCraft's own INFINITY brand. INFINITY
 * enquiries skip the manufacturing steps and are stored with category "infinity", so reporting can
 * separate them without a new database column.
 */
export type EnquiryType = "manufacturing" | "infinity";

export type EnquiryPayload = {
  enquiryType: EnquiryType;
  project: {
    category: string;
    stage: ProjectStage | "";
    description: string;
  };
  formulation: {
    status: FormulationStatus | "";
  };
  manufacturing: {
    canSize: CanSizeChoice | "";
    expectedVolume: string;
    launchTimeline: LaunchTimeline | "";
  };
  services: string[];
  contact: {
    name: string;
    company: string;
    email: string;
    phone: string;
    additionalInfo: string;
  };
};

export const emptyEnquiryPayload: EnquiryPayload = {
  enquiryType: "manufacturing",
  project: { category: "", stage: "", description: "" },
  formulation: { status: "" },
  manufacturing: { canSize: "", expectedVolume: "", launchTimeline: "" },
  services: [],
  contact: { name: "", company: "", email: "", phone: "", additionalInfo: "" },
};

/** A validated enquiry as stored — server-assigned fields added on top of the payload. */
export type StoredEnquiry = EnquiryPayload & {
  id: string;
  submittedAt: string;
  /**
   * First-party attribution captured by the browser (see lib/attribution/attribution.ts).
   * Contains no contact details; absent when nothing was captured.
   */
  attribution?: EnquiryAttribution;
};

export type EnquiryFieldErrors = {
  "project.category"?: string;
  "project.stage"?: string;
  "formulation.status"?: string;
  "manufacturing.canSize"?: string;
  "contact.name"?: string;
  "contact.company"?: string;
  "contact.email"?: string;
  "contact.phone"?: string;
  // Optional free-text fields: an error is only ever raised for unsupported
  // hidden characters (lib/text/unsupportedCharacters.ts), never for content.
  "project.description"?: string;
  "manufacturing.expectedVolume"?: string;
  "manufacturing.launchTimeline"?: string;
  "contact.additionalInfo"?: string;
};

export type EnquiryFieldKey = keyof EnquiryFieldErrors;
