import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Superior Logistics is an independent matching service connecting Australian businesses with vetted logistics, fulfilment and warehousing providers.",
};

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-8">
      <h2 className="text-2xl font-bold text-ink">{heading}</h2>
      <div className="mt-3 space-y-4 text-slate">{children}</div>
    </div>
  );
}

export default function About() {
  return (
    <section className="container-x max-w-3xl py-16">
      <Eyebrow>About</Eyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-ink sm:text-5xl">
        An independent matchmaker for logistics
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate">{site.oneLiner}</p>

      <div className="mt-10">
        <Block heading="What we are">
          <p>
            Superior Logistics is an independent comparison and referral service. We help
            Australian ecommerce and SMB shippers find the right third-party logistics,
            fulfilment, warehousing and freight partners for what they ship and where they are.
          </p>
        </Block>

        <Block heading="What we are not">
          <p>
            We are not a freight carrier, transport operator or logistics provider, and we
            don’t move, store or handle anyone’s goods. We are not affiliated with, endorsed
            by, or connected to any logistics company. When you use Superior Logistics, the
            actual logistics work is always carried out by an independent third-party provider
            you choose.
          </p>
        </Block>

        <Block heading="How matching works">
          <p>
            You tell us what you ship — volumes, products, location and what’s prompting the
            change. We line that brief up against vetted providers who genuinely fit by service,
            location and scale, and put a shortlist in front of you. You compare them on
            like-for-like terms and decide. There’s no obligation to proceed with anyone.
          </p>
        </Block>

        <Block heading="How we make money">
          <p>
            Our service is free for businesses looking for a provider. We’re paid a referral
            fee by the providers in our network when we introduce a genuinely suitable match.
            That keeps the service free for you, and it’s why we only pass your brief to
            providers who actually fit — sending poor matches helps no one.
          </p>
        </Block>

        <Block heading="How we stay independent">
          <p>
            We’re provider-agnostic. We don’t favour a provider because they pay more, and we’re
            not owned by any carrier or 3PL. Our only job is to match you well, because the
            network only works if businesses trust the recommendations.
          </p>
        </Block>
      </div>

      <div className="mt-10 rounded-xl2 bg-ink p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Tell us what you ship</h2>
        <p className="mx-auto mt-2 max-w-md text-white/70">
          A short brief, a vetted shortlist, and the decision stays yours.
        </p>
        <Link href="/get-quote" className="btn-amber mt-6">Get matched free</Link>
      </div>
    </section>
  );
}
