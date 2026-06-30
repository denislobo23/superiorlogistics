import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cities } from "@/lib/cities";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Logistics partners by city",
  description: "Compare vetted 3PL, fulfilment, warehousing and freight providers in Sydney, Melbourne, Brisbane, Perth and Adelaide.",
};

export default function LocationsIndex() {
  return (
    <section className="container-x py-16">
      <SectionHeading eyebrow="Locations" title="Compare providers in your metro"
        intro="We know which providers operate in each city’s industrial precincts." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((c) => (
          <Link key={c.slug} href={`/locations/${c.slug}`} className="card group">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={`/images/cities/${c.slug}.jpg`} alt={c.name} fill
                sizes="(max-width:768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-4 left-5">
                <h3 className="font-display text-2xl font-bold text-white">{c.name}</h3>
                <p className="text-sm text-white/80">{c.state}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
