import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, citySlugs, getCity } from "@/lib/cities";
import { services } from "@/lib/services";
import { getRegionPartner } from "@/lib/regionPartners";
import { Eyebrow } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";

export function generateStaticParams() {
  return citySlugs.map((city) => ({ city }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const c = getCity(params.city);
  if (!c) return {};
  return {
    title: `Logistics, 3PL & warehousing partners in ${c.name}`,
    description: `Compare vetted 3PL, fulfilment, warehousing and freight providers across ${c.name}, ${c.state}.`,
  };
}

export default function CityPage({ params }: { params: { city: string } }) {
  const c = getCity(params.city);
  if (!c) notFound();
  const region = getRegionPartner(c.slug);

  return (
    <>
      <section className="relative">
        <div className="relative h-[42vh] min-h-[320px] w-full overflow-hidden">
          <Image src={`/images/cities/${c.slug}.jpg`} alt={`${c.name} logistics`} fill priority
            className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/40 to-ink/20" />
          <div className="container-x absolute inset-x-0 bottom-0">
            <div className="pb-8 text-white">
              <Eyebrow>{c.name}, {c.state}</Eyebrow>
              <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
                Logistics partners in {c.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12">
        <p className="max-w-3xl text-lg leading-relaxed text-slate">{c.blurb}</p>
      </section>

      {/* Services in this city → the intersection pages */}
      <section className="container-x py-4">
        <h2 className="text-2xl font-bold text-ink">What we match in {c.name}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/locations/${c.slug}/${s.slug}`}
              className="card flex items-center justify-between p-5">
              <span className="font-semibold text-ink">{s.shortName}</span>
              <span className="text-amber">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Precincts — authentic local content + schema fuel */}
      <section className="container-x py-12">
        <h2 className="text-2xl font-bold text-ink">Where capacity sits in {c.name}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {c.precincts.map((p) => (
            <div key={p.slug} className="rounded-xl border border-line bg-white p-5">
              <h3 className="font-display font-bold text-ink">{p.name}</h3>
              <p className="mt-1 text-sm text-slate">{p.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-12">
        <div className="rounded-xl2 border border-line bg-white p-7 sm:p-10">
          <h2 className="text-2xl font-bold text-ink">Get matched in {c.name}</h2>
          {region.status === "live" && region.partnerName ? (
            <p className="mt-2 text-slate">
              Prefer to call? Reach our {c.name} desk on{" "}
              <a href={`tel:${region.trackedNumber}`} className="font-semibold text-amber">{region.displayNumber}</a>.
            </p>
          ) : (
            <p className="mt-2 text-slate">Tell us what you ship and we’ll shortlist vetted {c.name} providers.</p>
          )}
          <div className="mt-7"><EnquiryForm defaultCity={c.name} /></div>
        </div>
      </section>
    </>
  );
}
