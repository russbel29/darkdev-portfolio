# DarkDev Mexico launch

Relaunch the DarkDev portfolio for the Mexican market (Guadalajara) so it can capture clients legally from January.
Branch: `feat/mexico-launch`. The user approves every push and merge.

## Specs

- S1 Location and contact. User: "ya no vivo en Perú, me mude a Mexico en agosto"; city choice: "Guadalajara, Jalisco"; number: "+52 3329229104". Replace every Lima/Perú/+51 reference; locale `es_MX`.
- S2 Prices in pesos. User: "los precios se tienen que cambiar a pesos"; choices: "Propuesta, pero más baratos para entrar" and "IVA incluido". Approved launch prices: Presencia $2,600 MXN (normal $3,500), Crecimiento $5,600 MXN (normal $7,500), Pro $10,500 MXN (normal $14,000), Mantenimiento $450 MXN/mes (normal $600).
- S3 Plan contents. User: "el plan basico queria que fuera un landin page con boton de whatsapp del negocio (si tienes algo mejor proponlo) el premium no se, que podriamos ofrecer". Approved proposal: Presencia = 1-page landing, WhatsApp button with prefilled message, map and hours, responsive, Google Business Profile setup, 5-day delivery, 2 revisions. Crecimiento = Presencia + up to 6 sections, gallery and testimonials, working form, local SEO, Analytics, domain connection, 3 revisions. Pro = Crecimiento + up to 3 pages, online booking (Cal.com / Calendly), WhatsApp Business setup (catalog, quick and automatic replies), privacy notice, 2 months support. AI chatbot leaves the current offer (future add-on).
- S4 Working contact form (review finding: the form shows "✓ Mensaje enviado" but sends nothing). Web3Forms, honeypot, consent checkbox.
- S5 Legal. User: "y con temas de seguridad, terminos y condiciones, cookis etc, como va?". Aviso de Privacidad (LFPDPPP, Mexico) and Términos y Condiciones pages linked from the footer.
- S6 Honest portfolio: only Brigith & Perla is real; demos labeled as concept.
- S7 SEO and consistency: og:image, sitemap, robots, LocalBusiness schema, canonical; aligned delivery/revision numbers.
- S8 Security and performance: `vercel.json` security headers, self-hosted fonts, optimized images.
- S9 Domain. User choice: "Gratis con GitHub Student".
- S10 Workflow. User: "yo apruebo cada push y merge".

## Tasks

- [x] T0 — S10 — inline — preserve pending Pricing.astro change and ignore `.playwright-mcp/` — 6c0e62b, bf0b4e9
- [x] T1 — S1 — inline — migrate location, WhatsApp and locale to Guadalajara/+52 — d4c7869
- [x] T2 — S2, S3 — inline — new MXN plans with launch prices — e3af78e
- [~] T3 — S4 — inline — working form with Web3Forms — 0f0df46 (build verified; live send test pending user OK)
- [x] T4 — S5 — inline — privacy notice and terms pages — b93da02
- [x] T5 — S6 — inline — honest portfolio — d6cdf90
- [x] T6 — S7 — worker — SEO and number consistency — d68b1ca
- [~] T7 — S8 — worker — security headers and performance — 75d07ce, 23542f8 (verified locally; headers on Vercel pending preview check)
- [ ] T8 — S9 — blocked — connect GitHub Student domain (waits for user to claim it)

## Log

- L1 (user): "este es mi sitio web, y quiero mejorarlo, que me recomiendas? has una revision completa, dame el feddback sin cambiar nada todavia"
- L2 (user): "vamos a tener que modificar cosas porque ya no vivo en Perú, me mude a Mexico en agosto y estamos a diciembre, actualmente tengo residencia temporal, pero a mediados de enero tendro previsto mi residencia permanente por hija mexicana, desde ahi quiero que funcione DarkDev para poder ir toto por el tema legal, con respecto al dominio, tengo git hub studiante, eso me ayuda a obtener un dominio? los precios se tienen que cambiar a pesos, el plan basico queria que fuera un landin page con boton de whatsapp del negocio (si tienes algo mejor proponlo) el premium no se, que podriamos ofrecer, para pensar todo eso te necesito"
- L3 (user decisions): plans "Propuesta, pero más baratos para entrar"; IVA "IVA incluido"; domain "Gratis con GitHub Student"; city "Guadalajara, Jalisco"; Pricing.astro "Conservarlo en un commit aparte".
- L4 (user): "yo apruebo cada push y merge, entonces te paso mi numero +52 3329229104, y arrancamos"
- L5 (evidence): system clock is 2026-12-19, so the January target is January 2027. T1/T2 verified with `npm run build`; built HTML has wa.me/523329229104, "+52 33 2922 9104", es_MX, MXN launch prices, "IVA incluido", no "Chatbot"; no Lima/Perú/+51/USD/LATAM left in src/.
- L6 (user): "si, usa ese correo, por ahora no tenemos dominio, cuando lo tengamos actualizamos" (Web3Forms key b0463509-a8c8-4359-8d89-82238f34edf4, email russbel.celis12@gmail.com, continue T5-T7).
- L7 (decisions for T6/T7, parent): business data lives in `src/data/site.ts` (`SITE.url` = https://darkdev-portfolio.vercel.app until the domain exists). Pages: `/`, `/aviso-de-privacidad`, `/terminos`.
  - T6: canonical + og:url from `Astro.site`/`SITE.url`; set `site` in astro.config.mjs; og:image/twitter:image pointing to a new 1200x630 `public/og-image.png` (render an SVG with the brand colors from tailwind.config.mjs to PNG with the already-installed `sharp`; no new dependency); `public/robots.txt` with Sitemap line; sitemap as a static endpoint `src/pages/sitemap.xml.ts` listing the 3 pages (no new dependency); JSON-LD `ProfessionalService` on the home page only (name DarkDev, founder Person Russbel Celis Celestino, telephone +523329229104, email, address Guadalajara/Jalisco/MX, areaServed Guadalajara and México, priceRange "$2,600 - $10,500 MXN", sameAs GitHub/LinkedIn) via a named head slot in BaseLayout. Consistency: Hero stat "3 Revisiones" contradicts plans (2/3/ilimitadas) -> replace with a true stat (e.g. "1:1" / "Trato directo"); Process step 2 "3 rondas de revisión incluidas" -> revisions according to plan.
  - T7: `vercel.json` security headers (Content-Security-Policy allowing self, 'unsafe-inline' scripts/styles as Astro inlines them, connect-src/form-action https://api.web3forms.com, img-src self data, frame-ancestors 'none', object-src 'none', base-uri 'self'; X-Content-Type-Options nosniff; Referrer-Policy strict-origin-when-cross-origin; Strict-Transport-Security; Permissions-Policy). Self-host fonts: remove Google Fonts links (Inter, Space Grotesk) using @fontsource-variable packages; replace the Material Symbols font with inline SVG icons (icons used: restaurant, gavel, open_in_new, assignment, terminal, rocket_launch, check_circle, chat, location_on, schedule). The privacy notice already says the site uses no third-party cookies, so no request may go to Google Fonts. Images: add width/height (or Astro `<Image>`) to `russbel.jpg` and `brigith-perla-preview.png`; respect `prefers-reduced-motion` in the reveal script and keep content visible if JS fails.
- L8 (evidence): T7 high risk (item 2, CSP). Native review approved (lineage review-1f732b6ec2d7cb5d) with 3 advisories: R1-001 'unsafe-inline' trade-off; R4-001 reveal observer unguarded (content stays visible); R4-002 if the form provider changes, update connect-src/form-action in vercel.json. Independent verify: all 6 checks pass under real headers in headless Chrome (0 CSP violations, fonts self-hosted, no Google requests, form target allowed, reduced motion respected, only 2 font deps added). Fixed advisory: removed unsupported interest-cohort (23542f8).
- L9 (pending checks): (a) confirm vercel.json headers are served on a Vercel preview (`curl -sI <preview>/ | grep -i content-security-policy`), since @astrojs/vercel emits Build Output config without them; (b) live Web3Forms submission test (needs user OK, emails russbel.celis12@gmail.com); (c) user to provide a photo >= 800x800 (current russbel.jpg is 200x250); (d) user decisions: non-refundable deposit (terms section 10), 'Revisiones ilimitadas' on Pro, launch promo end date, full address in privacy notice.
