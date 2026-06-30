// lib/guides.ts
// Metadata for the decision-stage guides. Articles can be filled in later;
// the index page already uses the images you generated.

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
}

export const guides: Guide[] = [
  {
    slug: "choosing-3pl",
    title: "How to choose a 3PL partner in Australia",
    excerpt: "The questions that actually separate a good fit from an expensive mistake.",
  },
  {
    slug: "3pl-pricing",
    title: "3PL pricing explained — what you actually pay",
    excerpt: "Storage, inbound, pick-pack and the fees that hide in the fine print.",
  },
  {
    slug: "3pl-vs-inhouse",
    title: "3PL vs in-house fulfilment — when to switch",
    excerpt: "The volume and cost signals that mean it’s time to outsource.",
  },
  {
    slug: "cost-calculator",
    title: "Fulfilment cost benchmarks by order volume",
    excerpt: "Rough per-order ranges so you can sanity-check a quote.",
  },
  {
    slug: "warehousing-types",
    title: "Warehousing: pallet vs contract vs self-storage",
    excerpt: "Which storage model fits your stock, your cash flow and your growth.",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
