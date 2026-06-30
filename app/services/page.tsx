import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { SectionHeading, RouteLine } from "@/components/ui";

export const metadata: Metadata = {
  title: "Logistics services we match",
  description: "3PL & fulfilment, warehousing, freight, last-mile and freight forwarding — matched to vetted Australian providers.",
};

export default function ServicesIndex() {
  return (
    <section className="container-x py-16">
      <SectionHeading eyebrow="Services" title="What we match you with"
        intro="Choose a lane to see what to look for and compare vetted providers in your city." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="card group flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={`/images/services/${s.slug}.jpg`} alt={s.name} fill
                sizes="(max-width:768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold text-ink">{s.name}</h3>
              <p className="mt-2 flex-1 text-slate">{s.blurb}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber">
                Explore <RouteLine className="text-amber" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
