import type { Metadata } from "next";
import Image from "next/image";
import { guides } from "@/lib/guides";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Logistics & 3PL guides",
  description: "Practical guides on choosing a 3PL, understanding fulfilment pricing, and when to switch from in-house.",
};

export default function GuidesIndex() {
  return (
    <section className="container-x py-16">
      <SectionHeading eyebrow="Guides" title="Decide with your eyes open"
        intro="Short, practical reads to help you choose well before you sign anything." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <article key={g.slug} className="card flex flex-col">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image src={`/images/guides/${g.slug}.jpg`} alt={g.title} fill
                sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-ink">{g.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate">{g.excerpt}</p>
              <span className="mt-4 text-sm font-semibold text-amber">Coming soon</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
