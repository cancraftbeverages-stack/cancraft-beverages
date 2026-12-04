/**
 * The parts of the privacy policy (app/privacy-policy/page.tsx) that CanCraft decides.
 * PENDING Gaurav's confirmation: contactPerson, retention, replyWithin, and Microsoft in the page's provider list.
 */
export const privacyPolicy = {
  path: "/privacy-policy",
  /** Publication date of the current text, e.g. "5 December 2026". Set it in the release that publishes the page. */
  lastUpdated: null as string | null,
  contactPerson: "our privacy contact",
  retention: "24 months",
  replyWithin: "30 days",
} as const;
