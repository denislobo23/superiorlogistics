import Link from "next/link";
import { site } from "@/lib/site";

// ---- Signature: origin → destination route line -------------------------
export function RouteLine({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="46" height="10" viewBox="0 0 46 10" fill="none" aria-hidden>
      <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="9" y1="5" x2="37" y2="5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 3" />
      <circle cx="41" cy="5" r="4" fill="currentColor" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <RouteLine className="text-amber" />
      {children}
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-baseline gap-1.5 font-display font-extrabold text-xl tracking-tight">
      <span className={light ? "text-white" : "text-ink"}>Superior</span>
      <span className="text-amber">Logistics</span>
    </Link>
  );
}

// ---- Header --------------------------------------------------------------
const nav = [
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/guides", label: "Guides" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-medium text-slate hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/get-quote" className="btn-amber text-sm">Get matched</Link>
      </div>
    </header>
  );
}

// ---- Footer (the independence disclaimer is load-bearing) ----------------
export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">{site.oneLiner}</p>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
            ))}
            <li><Link href="/get-quote" className="hover:text-white">Get matched</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><a href={`mailto:${site.contactEmail}`} className="hover:text-white">{site.contactEmail}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">{site.independenceDisclaimer}</p>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}

// ---- Section heading -----------------------------------------------------
export function SectionHeading({
  eyebrow, title, intro, align = "left",
}: { eyebrow: string; title: string; intro?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate">{intro}</p>}
    </div>
  );
}
