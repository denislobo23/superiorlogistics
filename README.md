# Superior Logistics

Independent matching platform connecting Australian shippers with vetted 3PL, fulfilment,
warehousing and freight providers. Next.js 14 (App Router) + Tailwind. Data-driven from
`lib/` — the whole site (incl. the 25 city×service pages) generates from `services.ts` ×
`cities.ts`.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
```

## Add your images
Drop your JPGs into `public/images/` (create the folder) using the filenames in
`IMAGE_PROMPTS.md`:
```
public/images/
  hero.jpg  og-default.jpg  value-matching.jpg
  services/3pl-fulfilment.jpg … freight-forwarding.jpg
  cities/sydney.jpg … adelaide.jpg
  guides/choosing-3pl.jpg … warehousing-types.jpg
```
Components resolve them automatically by slug — no imports needed.

## Before launch
- [ ] Add `public/images/*` (your generated JPGs)
- [ ] Fill the `[bracketed]` entity / ABN details in `app/privacy` and `app/terms`
- [ ] **Have privacy + terms reviewed** — they’re sound templates, not legal advice
- [ ] Provision 5 tracked numbers → `lib/regionPartners.ts`, flip a region to `status: "live"`
- [ ] Confirm Formspree endpoint in `components/EnquiryForm.tsx` (set to `/f/mjgqeenn`)
- [ ] Record the launch date (your auDRP legitimate-interest evidence)
- [ ] Push to `denislobo23/superiorlogistics` → deploy on Vercel

## Notes
- Tailwind config is **v3**. On v4, move colours from `tailwind.config.ts` into an
  `@theme` block in `app/globals.css`.
- The footer disclaimer + `/about` state the independent-comparison model — keep them.
- Targeting: generic intent only; never the `.au` operator’s brand terms.

## Reference docs (not part of the build)
- `ARCHITECTURE.md` — the map
- `IMAGE_PROMPTS.md` / `Superior-Logistics-Image-Prompts.docx` — image prompt sheet
