import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";
import { guides } from "@/lib/guides";
import { Eyebrow, SectionHeading, RouteLine } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* ---- Hero: the matching thesis, not a stat block ---- */}
      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <Eyebrow>Independent logistics matching</Eyebrow>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Find the right logistics partner.
            <span className="text-amber"> Without the guesswork.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">
            Tell us what you ship. We match you with vetted 3PL, fulfilment, warehousing and
            freight providers across Australia — then you compare and choose. Free, no obligation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/get-quote" className="btn-amber">Get matched free</Link>
            <Link href="/services" className="btn-ghost">Browse by service</Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            {[
              ["Vetted", "independent providers"],
              ["5 metros", "Sydney to Perth"],
              ["No obligation", "compare, then decide"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-lg font-bold text-ink">{k}</dt>
                <dd className="text-slate">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl2 border border-line">
            <Image src="/images/hero.jpg" alt="Modern Australian distribution warehouse"
              width={1920} height={1080} priority
              className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-line bg-white px-5 py-4 shadow-lg sm:block">
            <RouteLine className="text-amber" />
            <p className="mt-1 text-sm font-medium text-ink">Shipper → matched partner</p>
          </div>
        </div>
      </section>

      {/* ---- Services ---- */}
      <section className="container-x py-16">
        <SectionHeading
          eyebrow="What we match"
          title="Five ways we connect you to capacity"
          intro="Pick the lane that fits. Every enquiry is routed to vetted providers who actually do that work in your city."
        />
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
                  Compare partners <RouteLine className="text-amber" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- How it works (a real sequence → numbered is honest here) ---- */}
      <section className="bg-amber-soft">
        <div className="container-x py-16">
          <SectionHeading eyebrow="How it works" title="Three steps, no sales gauntlet" />
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["01", "Tell us what you ship", "A two-minute brief: volumes, products, where you are and what’s prompting the change."],
              ["02", "We match you", "We line your brief up against vetted providers who genuinely fit — by service, location and scale."],
              ["03", "You compare and choose", "Talk to the shortlist, compare quotes on like-for-like terms, and decide. No obligation."],
            ].map(([n, t, d]) => (
              <li key={n}>
                <span className="font-display text-3xl font-extrabold text-amber">{n}</span>
                <h3 className="mt-3 text-xl font-bold text-ink">{t}</h3>
                <p className="mt-2 text-slate">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Cities ---- */}
      <section className="container-x py-16">
        <SectionHeading eyebrow="Where we operate" title="Capacity in five Australian metros"
          intro="Provider density clusters in each city’s industrial precincts. We know who’s where." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <Link key={c.slug} href={`/locations/${c.slug}`} className="card group relative">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={`/images/cities/${c.slug}.jpg`} alt={`${c.name} logistics`} fill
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

      {/* ---- Guides ---- */}
      <section className="container-x py-16">
        <SectionHeading eyebrow="Before you commit" title="Guides that save you a bad contract" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {guides.slice(0, 3).map((g) => (
            <Link key={g.slug} href={`/guides`} className="card group flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={`/images/guides/${g.slug}.jpg`} alt={g.title} fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-ink">{g.title}</h3>
                <p className="mt-2 text-sm text-slate">{g.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- Final CTA ---- */}
      <section className="container-x pb-4">
        <div className="rounded-xl2 bg-ink px-8 py-14 text-center text-white">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">
            Ready to find a partner that actually fits?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            One short brief. A vetted shortlist. You stay in control of the decision.
          </p>
          <Link href="/get-quote" className="btn-amber mt-8">Get matched free</Link>
        </div>
      </section>
    </>
  );
}
