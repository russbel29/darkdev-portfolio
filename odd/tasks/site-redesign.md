# DarkDev site redesign (pre-launch)

Redesign every section so the site stops looking like an AI template, and add the missing sections, on branch `feat/hero-resultado`; publish everything together before the mid-January 2027 launch.
The user approves every push and merge. Design directions live in `design/`; the chosen hero is `design/hero-redesign/03-resultado-primero.html`.

## Specs

- S1 Not AI-looking. User: "no quiero que se vea como algo creado con IA como se ve en muchas partes". Drop gradient text, glow blobs, faint grid, glassmorphism and repeated centered 3-card grids; use real work, a human voice and varied section rhythm.
- S2 Hero. User chose artboard 03 "Resultado primero" (implemented, 2fb69ab).
- S3 Large screens. User: "no es responsive, tengo que poner el zoom al 175% del navegador para que se vea bien si solo lo traigo al 100% se con demasiado espacio en negro" (fixed, ab0a06a).
- S4 Truthful portfolio. User: "lo de Brigith & Perla es una landing para mi hermana y esposa para un negocio de ellas, pero es de Perú, le falta modificar ciertas cosas y arreglarlas, agregar sus fotos etc, está incompleta pero si es de un cliente real". Live link hidden until finished (user choice "Ocultarlo hasta terminarla").
- S5 Ship together. User choice: "Juntarlo con todo el rediseño".
- S6 Missing sections proposed and accepted as direction: testimonials (only real ones), "para quién / rubros", FAQ, concrete benefits.
- S7 Upcoming real projects. User: "mis proximos 2 clientes quiero que sean el ingeniero y un arquitecto que es el esposo de mi cuñada.. con ellos puedo conseguir algo de influencia y reseñas reales en mi sitio web.. mas por el ingeniero que tiene un canal de youtube con Maria vision".

- S8 Divinas Lux. User: "ahora si, ya esta actualizado brigith y perla, cambió todo a divinas lux  https://divinaslux.vercel.app/ este si es un cliente real, con datos y fotos reales pero es de Perú, todavia me falta acordad con el ingeniero y el arquitecto".

- S9 Logos. User: "en la raiz proyecto, donde esta darkdev-portfolio, tengo una carpeta con mis logos, dirigete ahi, usa los logos en lo que hagan falta, y en vez de poner una foto mia en la parte sobre mi, cambiala por un logo, luego haces pr para aporbar los cambios y actualizar en vercel". Kit: ../logo-darkdev/DarkDev_Kit (production files in vectores/).

## Tasks

- [x] T1 — S2 — worker — implement hero 03 — 2fb69ab
- [x] T2 — S3 — inline — scale layout on large screens — ab0a06a
- [x] T3 — S4 — inline — "Proyecto real" caption and hidden live link — 9268cab
- [x] T4 — S1, S6 — worker — design directions for the remaining sections and new sections, consistent with hero 03 — 8617d55
- [x] T5a — S1, S6 — worker — implement "Cómo trabajo" option B (sticky con artefactos) from design/sections-redesign/03-como-trabajo-opciones.html — 63cfda4
- [x] T5b — S1, S6 — worker A — Projects, Para quién (Industries), Beneficios from direction 01 — 25e695c
- [x] T5c — S1, S6 — worker B — Inversión (Pricing), Reseñas (Testimonials, empty state), Sobre mí (About), Preguntas (FAQ), Contacto + Footer from direction 01 — b8b0133
- [x] T5d — S1, S6 — inline — wire new sections into src/pages/index.astro in direction 01 order and verify the whole page — b5fc307
- [x] T8 — S8 — worker — rename Brigith & Perla to Divinas Lux everywhere, new live screenshot, enable live link — 7f424ff
- [x] T9 — S9 — worker — brand logos in navbar, footer, About (replaces photo), favicons, og-image, JSON-LD logo — 65f0113
- [ ] T10 — S9 — parent — push branch and open PR (user approves merge)
- [ ] T6 — S7 — blocked — replace concept cards with the engineer's and architect's projects and real testimonials (waits for those projects)
- [ ] T7 — S5 — user — push, PR and merge before launch

## Log

- L1 (user): "primero arranquemos lo visual, el hero, como mencionas, aparte de eso, que mas se puede mejorar en el diseño para que sea aun mas llamativo, no quiero que se vea como algo creado con IA como se ve en muchas partes"
- L2 (design): `design/hero-redesign/` with 01-producto-al-frente, 02-editorial-humano, 03-resultado-primero; chosen artboard 03 (handed off and implemented); 01 and 02 are alternatives. System board `design/system.md`/`design/system.html` synced from tailwind.config.mjs.
- L3 (user): "no es responsive, tengo que poner el zoom al 175% del navegador para que se vea bien si solo lo traigo al 100% se con demasiado espacio en negro" — reproduced at 2560x1440 (content capped at 1280px); fixed with root font-size min(100vw/90, 28px) from 1440px and hero px->rem; verified screenshots at 2560/1920/1440/390.
- L4 (user): "lo de Brigith & Perla es una landing para mi hermana y esposa para un negocio de ellas, pero es de Perú, le falta modificar ciertas cosas y arreglarlas, agregar sus fotos etc, está incompleta pero si es de un cliente real, mis proximos 2 clientes quiero que sean el ingeniero y un arquitecto que es el esposo de mi cuñada.. con ellos puedo conseguir algo de influencia y reseñas reales en mi sitio web.. mas por el ingeniero que tiene un canal de youtube con Maria vision..., entonces ya cuando eso pase y podamos lanzar ahora si la web terminada al 100% a mediados de enero cuando obtenga toda mi documentacion, le damos con todo a esto"
- L5 (user choices): hero "Juntarlo con todo el rediseño"; Brigith & Perla link "Ocultarlo hasta terminarla".
- L6 (design): `design/sections-redesign/` with 01-editorial-con-ritmo and 02-prueba-y-proceso (full-page directions below the hero, incl. new sections: para quién, beneficios, FAQ, reseñas con estado vacío) and 03-como-trabajo-opciones (4 options for "Cómo trabajo": A línea de tiempo por días, B sticky con artefactos, C chat de WhatsApp, D tú/yo, requested by user: "tabmien tenemos que rediseñar la seccion "Cómo trabajo" dame opciones"); pending user choice; none handed off.
- L7 (user choices): direction "Quiero verlas primero" (pending, user reviews on canvas); "Cómo trabajo" = "B Sticky con material real"; Pro delivery "No, se acuerda en el brief"; upcoming projects stay generic: "Todavía no, genéricos".
- L8 (user): "continuamos trabajando" — no canvas comments yet and no direction chosen; parent starts T5a (option B is direction-independent) while T5b waits for the choice.
- L9 (user): direction "01 Editorial con ritmo". Order (from the artboard): Proyectos → Para quién → Beneficios → Cómo trabajo (option B, already built) → Inversión → Reseñas → Sobre mí → Preguntas → Contacto. T5a done (63cfda4).
- L10 (evidence): full page built (3 pages) with sections in direction 01 order (ids proyectos, para-quien, beneficios, proceso, precios, resenas, sobre-mi, preguntas, contacto); headless Chrome full-page captures at 1440/390/2560 show no horizontal overflow (scrollWidth = viewport); contact form script identical to HEAD. Pending: user visual review; About photo is 200x250 (needs >= 800x800).
- L11 (user): "ahora si, ya esta actualizado brigith y perla, cambió todo a divinas lux  https://divinaslux.vercel.app/ este si es un cliente real, con datos y fotos reales pero es de Perú, todavia me falta acordad con el ingeniero y el arquitecto"
- L12 (evidence): Divinas Lux facts from the live site (Salón · Spa, San Juan de Lurigancho, Lima; headline "Haz brillar tu lado más divino."); new screenshot src/assets/divinas-lux-preview.png; live link enabled; hero search chip set to "salón y spa cerca de mí" (parent, to avoid a Lima reference in the Guadalajara hero). Stack line keeps "Astro, Tailwind, SEO": Tailwind not confirmed on the live site.
- L13 (user): "en la raiz proyecto, donde esta darkdev-portfolio, tengo una carpeta con mis logos, dirigete ahi, usa los logos en lo que hagan falta, y en vez de poner una foto mia en la parte sobre mi, cambiala por un logo, luego haces pr para aporbar los cambios y actualizar en vercel"
- L14 (evidence): logos from DarkDev_Kit/vectores (horizontal-sobre-oscuro in nav/footer, principal-sobre-oscuro in About and og-image, favicon set); build OK; worker captures at 1440/2560/390 crisp, no overflow; og-image 1200x630 checked by parent.
- L15 (evidence): assess origin/main..HEAD medium, review not due; branch feat/hero-resultado pushed; gh pr create failed: "GraphQL: Resource not accessible by personal access token (createPullRequest)" — the PAT lacks pull-request write permission; user opens the PR from https://github.com/russbel29/darkdev-portfolio/pull/new/feat/hero-resultado.
