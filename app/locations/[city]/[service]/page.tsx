import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { citySlugs, getCity } from "@/lib/cities";
import { serviceSlugs, getService } from "@/lib/services";
import { getRegionPartner } from "@/lib/regionPartners";
import { serviceSchema, JsonLd } from "@/lib/seo";
import { Eyebrow } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";

export function generateStaticParams() {
  return citySlugs.flatMap((city) =>
    serviceSlugs.map((service) => ({ city, service }))
  );
}

export function generateMetadata(
  { params }: { params: { city: string; service: string } }
): Metadata {
  const c = getCity(params.city);
  const s = getService(params.service);
  if (!c || !s) return {};
  return {
    title: `${s.name} in ${c.name} — Compare vetted partners`,
    description: `Compare vetted ${s.shortName} providers in ${c.name}, ${c.state}. ${s.blurb}`,
  };
}

export default function IntersectionPage(
  { params }: { params: { city: string; service: string } }
) {
  const c = getCity(params.city);
  const s = getService(params.service);
  if (!c || !s) notFound();
  const region = getRegionPartner(c.slug);

  return (
    <>
      <JsonLd data={serviceSchema(s, c)} />

      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-2">
        <div>
          <Eyebrow>{s.shortName} · {c.name}</Eyebrow>
          <h1 className="mt-4 text-4xl font-extrabold text-ink sm:text-5xl">
            {s.name} in {c.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate">
            {s.blurb} We match {c.name} businesses with vetted providers across the metro’s
            main industrial precincts.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/get-quote" className="btn-amber">Get matched free</Link>
            {region.status === "live" && (
              <a href={`tel:${region.trackedNumber}`} className="btn-ghost">{region.displayNumber}</a>
            )}
          </div>
        </div>
        <div className="overflow-hidden rounded-xl2 border border-line">
          <Image src={`/images/services/${s.slug}.jpg`} alt={`${s.name} in ${c.name}`}
            width={1200} height={900} priority className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="container-x py-10">
        <h2 className="text-2xl font-bold text-ink">
          Choosing {s.shortName.toLowerCase()} in {c.name}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {s.whatToLookFor.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-line bg-white p-5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber" />
              <span className="text-slate">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x py-10">
        <h2 className="text-2xl font-bold text-ink">{c.name} precincts we cover</h2>
        <p className="mt-2 max-w-2xl text-slate">
          Most {c.name} {s.shortName.toLowerCase()} capacity sits in these areas — we match you to providers near your stock and your customers.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {c.precincts.map((p) => (
            <span key={p.slug} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink">
              {p.name}
            </span>
          ))}
        </div>
      </section>

      <section className="container-x py-12">
        <div className="rounded-xl2 bg-ink p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Get matched with {c.name} {s.shortName.toLowerCase()} providers</h2>
          <p className="mt-2 mb-7 text-white/70">Free, no obligation. We shortlist; you choose.</p>
          <div className="rounded-xl2 bg-white p-6 sm:p-8">
            <EnquiryForm defaultCity={c.name} defaultService={s.name} />
          </div>
        </div>
      </section>
    </>
  );
}
