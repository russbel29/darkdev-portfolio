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
- [ ] T1 — S1 — inline — migrate location, WhatsApp and locale to Guadalajara/+52
- [ ] T2 — S2, S3 — inline — new MXN plans with launch prices
- [ ] T3 — S4 — inline — working form with Web3Forms (needs access key from user)
- [ ] T4 — S5 — inline — privacy notice and terms pages
- [ ] T5 — S6 — inline — honest portfolio
- [ ] T6 — S7 — inline — SEO and number consistency
- [ ] T7 — S8 — inline — security headers and performance
- [ ] T8 — S9 — blocked — connect GitHub Student domain (waits for user to claim it)

## Log

- L1 (user): "este es mi sitio web, y quiero mejorarlo, que me recomiendas? has una revision completa, dame el feddback sin cambiar nada todavia"
- L2 (user): "vamos a tener que modificar cosas porque ya no vivo en Perú, me mude a Mexico en agosto y estamos a diciembre, actualmente tengo residencia temporal, pero a mediados de enero tendro previsto mi residencia permanente por hija mexicana, desde ahi quiero que funcione DarkDev para poder ir toto por el tema legal, con respecto al dominio, tengo git hub studiante, eso me ayuda a obtener un dominio? los precios se tienen que cambiar a pesos, el plan basico queria que fuera un landin page con boton de whatsapp del negocio (si tienes algo mejor proponlo) el premium no se, que podriamos ofrecer, para pensar todo eso te necesito"
- L3 (user decisions): plans "Propuesta, pero más baratos para entrar"; IVA "IVA incluido"; domain "Gratis con GitHub Student"; city "Guadalajara, Jalisco"; Pricing.astro "Conservarlo en un commit aparte".
- L4 (user): "yo apruebo cada push y merge, entonces te paso mi numero +52 3329229104, y arrancamos"
