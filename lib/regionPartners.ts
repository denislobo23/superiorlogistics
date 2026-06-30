// lib/regionPartners.ts
// Your per-region attribution layer — same pattern as adelaideroofers' regionPartners.
// One tracked number per metro so every enquiry/call is attributable to a city, and
// you can hand a partner "their" number + a shared outcome ledger.
//
// status drives display logic:
//   'live'    -> show number + partner, route enquiries to them
//   'seeking' -> show enquiry form only, you broker manually until a partner signs
//
// Provision the numbers via CallRail (or local landlines) before launch — same step
// as the four Adelaide landlines. Leave as placeholders until then.

import type { CitySlug } from "./cities";

export interface RegionPartner {
  trackedNumber: string;   // E.164 for tel: links, e.g. "+61299990000"
  displayNumber: string;   // human format, e.g. "(02) 9999 0000"
  partnerName: string | null;
  status: "live" | "seeking";
}

export const regionPartners: Record<CitySlug, RegionPartner> = {
  sydney:    { trackedNumber: "+6120000000", displayNumber: "(02) 0000 0000", partnerName: null, status: "seeking" },
  melbourne: { trackedNumber: "+6130000000", displayNumber: "(03) 0000 0000", partnerName: null, status: "seeking" },
  brisbane:  { trackedNumber: "+6170000000", displayNumber: "(07) 0000 0000", partnerName: null, status: "seeking" },
  perth:     { trackedNumber: "+6180000000", displayNumber: "(08) 0000 0000", partnerName: null, status: "seeking" },
  adelaide:  { trackedNumber: "+6180000001", displayNumber: "(08) 0000 0001", partnerName: null, status: "seeking" },
};

export const getRegionPartner = (city: CitySlug) => regionPartners[city];
