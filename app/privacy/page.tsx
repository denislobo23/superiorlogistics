import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Superior Logistics collects, uses and shares your information.",
};

// NOTE FOR DENIS: this is a sound starting template, not legal advice.
// Fill the [bracketed] details and have it reviewed before launch.

const updated = "1 July 2026";

function S({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-7">
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-slate">{children}</div>
    </div>
  );
}

export default function Privacy() {
  return (
    <section className="container-x max-w-3xl py-16">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-ink sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-slate">Last updated: {updated}</p>

      <p className="mt-6 text-slate">
        This policy explains how Superior Logistics (“we”, “us”), operated by
        [your registered entity, ABN [••• ••• •••]], handles personal information in line with
        the Privacy Act 1988 (Cth) and the Australian Privacy Principles.
      </p>

      <div className="mt-8">
        <S title="What we collect">
          <p>
            When you submit an enquiry we collect the details you provide: your name and
            business name, work email, phone number, location, the services and volumes you’re
            interested in, and anything you include in your message. We may also collect basic
            analytics such as pages visited and approximate location, via cookies.
          </p>
        </S>
        <S title="Why we collect it">
          <p>
            We use your information for one core purpose: to match your enquiry with suitable
            third-party logistics providers and to follow up about that match. We may also use
            it to improve the service and to meet legal obligations.
          </p>
        </S>
        <S title="Who we share it with">
          <p>
            Because we’re a matching service, we share the relevant parts of your enquiry with
            the vetted third-party providers we believe genuinely fit your needs, so they can
            contact you with a proposal. We only share what’s necessary, and only with providers
            relevant to your enquiry. We use Formspree to receive form submissions; their
            handling of data is governed by their own privacy terms. We don’t sell your
            personal information.
          </p>
        </S>
        <S title="Storage and security">
          <p>
            We take reasonable steps to protect your information from misuse, loss and
            unauthorised access. No online service is perfectly secure, but we limit access to
            your data to what’s needed to run the matching service.
          </p>
        </S>
        <S title="Access, correction and complaints">
          <p>
            You can ask us what personal information we hold about you, request a correction, or
            ask us to delete it, by emailing {site.contactEmail}. If you have a privacy concern
            you can raise it with us first, and you may also contact the Office of the Australian
            Information Commissioner (oaic.gov.au).
          </p>
        </S>
        <S title="Cookies">
          <p>
            We use cookies for basic analytics to understand how the site is used. You can
            disable cookies in your browser; some parts of the site may work less smoothly.
          </p>
        </S>
        <S title="Changes">
          <p>
            We may update this policy from time to time. The “last updated” date above shows the
            current version.
          </p>
        </S>
        <S title="Contact">
          <p>Questions about privacy? Email {site.contactEmail}.</p>
        </S>
      </div>
    </section>
  );
}
