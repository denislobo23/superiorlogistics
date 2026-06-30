import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Get matched with logistics partners",
  description: "Tell us what you ship and we’ll match you with vetted 3PL, fulfilment, warehousing and freight providers. Free, no obligation.",
};

export default function GetQuote() {
  return (
    <section className="container-x grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <Eyebrow>Get matched</Eyebrow>
        <h1 className="mt-4 text-4xl font-extrabold text-ink sm:text-5xl">
          One brief. A vetted shortlist.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate">
          Fill this in once. We line your needs up against providers who genuinely fit —
          by service, location and scale — and put a shortlist in front of you. You compare
          and choose. We never charge you, and we only share your brief with relevant providers.
        </p>
        <ul className="mt-8 space-y-3 text-slate">
          {["Free for businesses — providers pay us", "No obligation to proceed", "Vetted, independent providers only"].map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber" />{t}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl2 border border-line bg-white p-7 sm:p-9">
        <EnquiryForm />
      </div>
    </section>
  );
}
