// lib/cities.ts
// The "city" axis. Five metros (matches your justblinds five-metro pattern).
// `precincts` are REAL industrial/logistics zones in each metro — this is where 3PL
// and warehousing capacity actually sits. They give you authentic local-SEO content
// and LocalBusiness/areaServed schema, the same way suburb pages did on adelaideroofers.
//
// Recommended page-generating matrix to launch: 5 cities × 5 services = 25 intersection
// pages, + 5 city hubs + 5 service pillars. Precincts render as sections + schema WITHIN
// the city pages to start (avoids thin-content sprawl). Promote a precinct to its own
// page later only if a specific one earns search traffic.

export type CitySlug = "sydney" | "melbourne" | "brisbane" | "perth" | "adelaide";

export interface Precinct {
  name: string;
  slug: string;
  note: string; // why this precinct matters logistically
}

export interface City {
  slug: CitySlug;
  name: string;
  state: string;
  blurb: string;
  precincts: Precinct[];
}

export const cities: City[] = [
  {
    slug: "sydney",
    name: "Sydney",
    state: "NSW",
    blurb:
      "Australia's largest consumer market and busiest container port. 3PL and " +
      "warehousing capacity clusters in the Western Sydney industrial belt around " +
      "the Moorebank intermodal terminal.",
    precincts: [
      { name: "Eastern Creek", slug: "eastern-creek", note: "Major modern distribution-centre hub off the M7." },
      { name: "Erskine Park", slug: "erskine-park", note: "Large-format DC precinct, strong motorway access." },
      { name: "Moorebank", slug: "moorebank", note: "Intermodal freight terminal — rail-linked import flow." },
      { name: "Prestons", slug: "prestons", note: "South-west growth corridor warehousing." },
      { name: "Wetherill Park", slug: "wetherill-park", note: "Established central-west industrial estate." },
    ],
  },
  {
    slug: "melbourne",
    name: "Melbourne",
    state: "VIC",
    blurb:
      "Australia's freight and logistics capital, anchored by the Port of Melbourne. " +
      "The west (Truganina/Laverton) and south-east (Dandenong) hold the bulk of " +
      "fulfilment and warehousing capacity.",
    precincts: [
      { name: "Truganina", slug: "truganina", note: "West-side mega-DC precinct, close to the port and Western Ring Road." },
      { name: "Dandenong South", slug: "dandenong-south", note: "South-east manufacturing and 3PL heartland." },
      { name: "Laverton North", slug: "laverton-north", note: "Port-adjacent freight and warehousing." },
      { name: "Derrimut", slug: "derrimut", note: "Central-west distribution estates." },
      { name: "Somerton", slug: "somerton", note: "Northern industrial and intermodal access." },
    ],
  },
  {
    slug: "brisbane",
    name: "Brisbane",
    state: "QLD",
    blurb:
      "The fastest-growing east-coast logistics market and gateway to Queensland. " +
      "Capacity concentrates in the southern corridor toward the Logan motorway and " +
      "the Port of Brisbane / TradeCoast.",
    precincts: [
      { name: "Acacia Ridge", slug: "acacia-ridge", note: "Established southern freight and rail terminal precinct." },
      { name: "Wacol", slug: "wacol", note: "Major DC corridor on the Ipswich Motorway." },
      { name: "Larapinta", slug: "larapinta", note: "Modern large-format distribution estate." },
      { name: "Hemmant", slug: "hemmant", note: "Port-of-Brisbane adjacent, import logistics." },
      { name: "Berrinba", slug: "berrinba", note: "Logan corridor warehousing growth area." },
    ],
  },
  {
    slug: "perth",
    name: "Perth",
    state: "WA",
    blurb:
      "An isolated market where local warehousing and fulfilment matter more — most " +
      "capacity sits in the Kewdale/Welshpool freight precinct beside the airport and " +
      "the Kewdale intermodal terminal.",
    precincts: [
      { name: "Kewdale", slug: "kewdale", note: "Perth's primary freight hub and intermodal terminal." },
      { name: "Welshpool", slug: "welshpool", note: "Dense established industrial and 3PL estate." },
      { name: "Forrestfield", slug: "forrestfield", note: "Airport-adjacent freight and storage." },
      { name: "Canning Vale", slug: "canning-vale", note: "Large south-east distribution precinct." },
      { name: "Hazelmere", slug: "hazelmere", note: "Eastern industrial growth area." },
    ],
  },
  {
    slug: "adelaide",
    name: "Adelaide",
    state: "SA",
    blurb:
      "A compact, cost-competitive logistics market. Warehousing concentrates in the " +
      "northern and inner-north-west industrial precincts with good access to Port " +
      "Adelaide and the interstate corridors.",
    precincts: [
      { name: "Wingfield", slug: "wingfield", note: "Inner-north-west industrial core near the port." },
      { name: "Gillman", slug: "gillman", note: "Port-adjacent logistics land." },
      { name: "Regency Park", slug: "regency-park", note: "Established distribution estate." },
      { name: "Edinburgh North", slug: "edinburgh-north", note: "Northern manufacturing and 3PL precinct." },
      { name: "Direk", slug: "direk", note: "Northern growth-corridor warehousing." },
    ],
  },
];

export const citySlugs = cities.map((c) => c.slug);
export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
