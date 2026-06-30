import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, serviceSlugs, getService } from "@/lib/services";
import { cities } from "@/lib/cities";
import { Eyebrow } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const s = getService(params.service);
  if (!s) return {};
  return {
    title: `${s.name} — Compare Australian providers`,
    description: s.blurb,
  };
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const s = getService(params.service);
  if (!s) notFound();

  return (
    <>
      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-2">
        <div>
          <Eyebrow>{s.shortName}</Eyebrow>
          <h1 className="mt-4 text-4xl font-extrabold text-ink sm:text-5xl">{s.name}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate">{s.blurb}</p>
          <p className="mt-3 text-slate"><span className="font-semibold text-ink">Best for:</span> {s.idealFor}</p>
          <Link href="/get-quote" className="btn-amber mt-7">Get matched free</Link>
        </div>
        <div className="overflow-hidden rounded-xl2 border border-line">
          <Image src={`/images/services/${s.slug}.jpg`} alt={s.name} width={1200} height={900}
            className="h-full w-full object-cover" priority />
        </div>
      </section>

      <section className="container-x py-12">
        <h2 className="text-2xl font-bold text-ink">What to look for in a {s.shortName.toLowerCase()} partner</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {s.whatToLookFor.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-line bg-white p-5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber" />
              <span className="text-slate">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x py-12">
        <h2 className="text-2xl font-bold text-ink">{s.shortName} by city</h2>
        <p className="mt-2 text-slate">Compare vetted providers in your metro.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {cities.map((c) => (
            <Link key={c.slug} href={`/locations/${c.slug}/${s.slug}`}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-ink">
              {s.shortName} in {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x py-12">
        <div className="rounded-xl2 border border-line bg-white p-7 sm:p-10">
          <h2 className="text-2xl font-bold text-ink">Get matched with {s.shortName.toLowerCase()} providers</h2>
          <p className="mt-2 mb-7 text-slate">One short brief — we’ll do the shortlisting.</p>
          <EnquiryForm defaultService={s.name} />
        </div>
      </section>
    </>
  );
}
