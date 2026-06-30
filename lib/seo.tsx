import { site } from "./site";
import type { City } from "./cities";
import type { Service } from "./services";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.oneLiner,
    email: site.contactEmail,
    areaServed: "AU",
  };
}

// Comparison/referral service for a city × service page
export function serviceSchema(service: Service, city: City) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `${service.name} matching`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: [
      { "@type": "City", name: city.name },
      ...city.precincts.map((p) => ({ "@type": "Place", name: `${p.name}, ${city.name}` })),
    ],
    description: `Compare vetted ${service.shortName} providers in ${city.name}. ${service.blurb}`,
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
