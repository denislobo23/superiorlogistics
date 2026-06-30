// lib/services.ts
// The "service" axis of your matrix. Five pillars, chosen to sit in the
// 3PL/fulfilment lane (your wedge) — deliberately NOT heavy-haulage / over-dimension,
// which is the .au operator's niche. Each pillar drives:
//   - /services/[slug]            (pillar page)
//   - /locations/[city]/[slug]    (the high-intent intersection pages)
// `intentKeywords` feed titles/H1s/meta. `whatToLookFor` feeds the body content
// and doubles as the matching questionnaire logic later.

export type ServiceSlug =
  | "3pl-fulfilment"
  | "warehousing"
  | "freight-distribution"
  | "last-mile"
  | "freight-forwarding";

export interface Service {
  slug: ServiceSlug;
  name: string;       // full H1 name
  shortName: string;  // nav / chips
  blurb: string;      // 1-2 sentence intro
  intentKeywords: string[]; // generic intent only — never brand terms
  idealFor: string;   // who searches this
  whatToLookFor: string[]; // becomes body content + match criteria
}

export const services: Service[] = [
  {
    slug: "3pl-fulfilment",
    name: "3PL & Order Fulfilment",
    shortName: "3PL & Fulfilment",
    blurb:
      "Outsource pick, pack and ship to a third-party logistics partner so you can " +
      "scale orders without running your own warehouse.",
    intentKeywords: [
      "3pl provider",
      "order fulfilment",
      "ecommerce fulfilment",
      "pick and pack",
      "fulfilment centre",
    ],
    idealFor: "Ecommerce brands and online sellers outgrowing self-fulfilment.",
    whatToLookFor: [
      "Integrations with your store platform (Shopify, WooCommerce, BigCommerce)",
      "Per-order pick-pack pricing vs storage and inbound fees",
      "Cut-off times and same-day dispatch capability",
      "Returns handling and reverse logistics",
      "Carrier mix and ability to rate-shop on your behalf",
    ],
  },
  {
    slug: "warehousing",
    name: "Warehousing & Storage",
    shortName: "Warehousing",
    blurb:
      "Short or long-term storage, from pallet space to full contract warehousing, " +
      "in industrial precincts close to freight routes.",
    intentKeywords: [
      "warehousing",
      "pallet storage",
      "contract warehousing",
      "bonded warehouse",
      "storage space for business",
    ],
    idealFor: "Importers, wholesalers and brands needing flexible storage.",
    whatToLookFor: [
      "Pricing model: per pallet, per sqm, or contract",
      "Racking type and ceiling height for your SKUs",
      "Temperature control / bonded / dangerous goods if relevant",
      "Inventory management system and stock visibility",
      "Proximity to ports, intermodal terminals and your customers",
    ],
  },
  {
    slug: "freight-distribution",
    name: "Freight & Distribution",
    shortName: "Freight",
    blurb:
      "Interstate and metro freight — LTL, FTL and pallet distribution — matched to " +
      "carriers with the right lanes and rates for your volumes.",
    intentKeywords: [
      "freight company",
      "interstate freight",
      "pallet freight",
      "LTL freight",
      "distribution services",
    ],
    idealFor: "Businesses moving pallets and cartons between cities or to retailers.",
    whatToLookFor: [
      "Lane coverage for your routes (metro, regional, interstate)",
      "LTL vs FTL pricing and consolidation options",
      "Transit times and on-time performance data",
      "Tracking and proof-of-delivery",
      "Insurance and claims handling",
    ],
  },
  {
    slug: "last-mile",
    name: "Last-Mile & Same-Day Delivery",
    shortName: "Last-Mile",
    blurb:
      "Local same-day and next-day delivery partners for brands competing on " +
      "speed in metro markets.",
    intentKeywords: [
      "same day delivery",
      "last mile delivery",
      "courier service business",
      "local delivery partner",
      "next day delivery",
    ],
    idealFor: "Retailers and DTC brands offering fast metro delivery.",
    whatToLookFor: [
      "Same-day vs next-day cut-offs and coverage zones",
      "Live tracking and delivery notifications for customers",
      "Surge capacity for peak periods",
      "Returns pickup options",
      "API / store integration for automated booking",
    ],
  },
  {
    slug: "freight-forwarding",
    name: "Freight Forwarding & Import",
    shortName: "Forwarding & Import",
    blurb:
      "International freight forwarding and customs brokerage to land your goods " +
      "and feed them straight into fulfilment.",
    intentKeywords: [
      "freight forwarder",
      "customs broker",
      "import freight",
      "sea freight",
      "air freight forwarding",
    ],
    idealFor: "Importers bringing stock into Australia from overseas suppliers.",
    whatToLookFor: [
      "Sea vs air options and consolidation (LCL/FCL)",
      "Customs brokerage and duty/GST handling",
      "Door-to-door vs port-to-door scope",
      "Visibility from origin to warehouse",
      "Ability to deliver direct into a 3PL/fulfilment partner",
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug);
export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
