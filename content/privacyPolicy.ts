/**
 * The parts of the privacy policy (app/privacy-policy/page.tsx) that CanCraft decides.
 * Contact, retention, reply time and the providers listed on the page: confirmed by Gaurav on 2026-12-04.
 */
export const privacyPolicy = {
  path: "/privacy-policy",
  /** Date of the last change to the text. Update it in the release that changes the page. */
  lastUpdated: "4 December 2026",
  contactPerson: "our privacy contact",
  retention: "24 months",
  replyWithin: "30 days",
} as const;
