"use client";

import { useState } from "react";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";

// Formspree endpoint
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjgqeenn";

type Status = "idle" | "sending" | "done" | "error";

export default function EnquiryForm({
  defaultCity = "",
  defaultService = "",
}: { defaultCity?: string; defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl2 border border-line bg-amber-soft p-8 text-center">
        <h3 className="text-xl font-bold text-ink">Thanks — we’re on it.</h3>
        <p className="mt-2 text-slate">
          We’ll match your brief to vetted partners and be in touch shortly. No obligation.
        </p>
      </div>
    );
  }

  const field = "w-full rounded-lg border border-line bg-white px-4 py-3 text-ink outline-none focus:border-navy focus:ring-2 focus:ring-navy/15";
  const label = "block text-sm font-medium text-ink mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="business">Business name</label>
          <input id="business" name="business" required className={field} placeholder="Your company" />
        </div>
        <div>
          <label className={label} htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" required className={field} placeholder="you@company.com.au" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="phone">Phone</label>
          <input id="phone" name="phone" className={field} placeholder="Optional" />
        </div>
        <div>
          <label className={label} htmlFor="volume">Monthly order / pallet volume</label>
          <select id="volume" name="volume" className={field} defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Under 500</option>
            <option>500–2,000</option>
            <option>2,000–10,000</option>
            <option>10,000+</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="city">Closest metro</label>
          <select id="city" name="city" required className={field} defaultValue={defaultCity}>
            <option value="" disabled>Choose a city</option>
            {cities.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="service">What you need</label>
          <select id="service" name="service" required className={field} defaultValue={defaultService}>
            <option value="" disabled>Choose a service</option>
            {services.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="message">Tell us what you ship</label>
        <textarea id="message" name="message" rows={4} className={field}
          placeholder="Products, current setup, what’s prompting the change…" />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">Something went wrong sending that. Email {`enquiries@superiorlogistics.com.au`} and we’ll pick it up.</p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-amber w-full sm:w-auto disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Get matched free"}
      </button>
      <p className="text-xs text-slate">Free and no obligation. We’ll only share your brief with relevant vetted providers.</p>
    </form>
  );
}
