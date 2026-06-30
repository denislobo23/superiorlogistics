import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing your use of the Superior Logistics website and matching service.",
};

// NOTE FOR DENIS: sound starting template, not legal advice. Fill the [brackets]
// and have it reviewed. Governing law set to Victoria — change if needed.

const updated = "1 July 2026";

function S({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-7">
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-slate">{children}</div>
    </div>
  );
}

export default function Terms() {
  return (
    <section className="container-x max-w-3xl py-16">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-4 text-4xl font-extrabold text-ink sm:text-5xl">Terms of Use</h1>
      <p className="mt-4 text-sm text-slate">Last updated: {updated}</p>

      <p className="mt-6 text-slate">
        These terms govern your use of the Superior Logistics website and matching service,
        operated by [your registered entity, ABN [••• ••• •••]]. By using the site you agree to them.
      </p>

      <div className="mt-8">
        <S title="What we do">
          <p>
            Superior Logistics is an independent comparison and referral service. We introduce
            businesses to third-party logistics providers. We are not a freight carrier or
            logistics operator and we don’t handle goods.
          </p>
        </S>
        <S title="We’re not a party to your provider agreement">
          <p>
            Any contract for logistics services is between you and the provider you choose. We
            aren’t a party to it, and we’re not responsible for a provider’s performance,
            pricing, conduct or the quality of their services. You should do your own due
            diligence before engaging any provider.
          </p>
        </S>
        <S title="No guarantee of outcome">
          <p>
            We aim to match you with suitable providers, but we don’t guarantee that a match will
            be made, that any provider will quote, or that any particular result will follow. The
            information on this site is general in nature.
          </p>
        </S>
        <S title="Your information">
          <p>
            By submitting an enquiry you agree we may share the relevant details with vetted
            providers so they can contact you. See our Privacy Policy for how we handle your
            information.
          </p>
        </S>
        <S title="Intellectual property">
          <p>
            The content, branding and design of this site belong to Superior Logistics and may
            not be copied or reused without permission.
          </p>
        </S>
        <S title="Liability">
          <p>
            To the extent permitted by law, and subject to any rights you have under the
            Australian Consumer Law that cannot be excluded, we’re not liable for any loss
            arising from your use of the site or from your dealings with any provider introduced
            through it.
          </p>
        </S>
        <S title="Governing law">
          <p>These terms are governed by the laws of Victoria, Australia.</p>
        </S>
        <S title="Contact">
          <p>Questions about these terms? Email {site.contactEmail}.</p>
        </S>
      </div>
    </section>
  );
}
