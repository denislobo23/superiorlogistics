// lib/site.ts
// Single source of truth for brand, positioning, and the legal/independence framing.
// The disclaimer + "independent comparison service" language is load-bearing:
// it keeps you clearly in class-35 (comparison/referral) territory, not class-39
// (transport), and is your separation from any logistics *operator*.

export const site = {
  name: "Superior Logistics",
  domain: "superiorlogistics.com.au",
  url: "https://superiorlogistics.com.au",

  // What we ARE: a neutral matching/comparison platform. What we are NOT: a carrier.
  tagline: "Compare vetted 3PL, fulfilment & warehousing partners across Australia",
  oneLiner:
    "Superior Logistics is an independent matching service that connects Australian " +
    "ecommerce and SMB shippers with vetted third-party logistics, fulfilment and " +
    "warehousing providers. We don't move freight — we help you find the partner who does.",

  // Footer / About disclaimer. Put this verbatim in the footer of EVERY page.
  independenceDisclaimer:
    "Superior Logistics is an independent comparison and referral service. " +
    "We are not a freight carrier, transport operator or logistics provider, and " +
    "we are not affiliated with any logistics company. We connect businesses with " +
    "independent third-party providers and may receive a referral fee.",

  contactEmail: "enquiries@superiorlogistics.com.au",

  // Default OG / meta
  defaultTitle: "Superior Logistics — Compare 3PL & Fulfilment Partners in Australia",
  defaultDescription:
    "Tell us what you ship. We match you with vetted 3PL, fulfilment, warehousing and " +
    "freight partners in Sydney, Melbourne, Brisbane, Perth and Adelaide. Free, no obligation.",
} as const;

export type Site = typeof site;
