# DarkDev design system (synced, read-only)

Sources read: `tailwind.config.mjs`, `src/layouts/BaseLayout.astro` (global styles, font imports, reveal script), `src/components/Hero.astro`, `src/components/Navbar.astro`, `src/components/WhatsAppButton.astro`.
Fonts are self-hosted in the real site (`@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`); artboards use system stacks that name them first.

## Colors

Source: `tailwind.config.mjs` (`theme.extend.colors`).

| Token | Value | Usage |
| --- | --- | --- |
| `surface` | `#131318` | Page background (`body`) |
| `surface-dim` | `#0e0e13` | Deepest background |
| `surface-low` | `#1b1b20` | Low raised surface |
| `surface-container` | `#1f1f25` | Cards, badge, tooltip |
| `surface-high` | `#2a292f` | Higher raised surface |
| `surface-highest` | `#35343a` | Highest raised surface |
| `on-surface` | `#e4e1e9` | Primary text |
| `on-surface-variant` | `#ccc3d8` | Secondary text, nav links |
| `outline` | `#958da1` | Tertiary text, captions |
| `outline-variant` | `#4a4455` | Borders, dividers |
| `primary` | `#d2bbff` | Hover/active text, links on dark |
| `primary-container` | `#7c3aed` | Brand fill: primary button, logo "Dev" |
| `on-primary-container` | `#ede0ff` | Text on `primary-container` |
| `secondary` | `#4cd7f6` | Cyan accent (badge dot, gradient end) |
| `secondary-dim` | `#acedff` | Light cyan |
| `whatsapp` | `#25D366` | Floating WhatsApp button (`src/components/WhatsAppButton.astro`, literal `bg-[#25D366]`) |

Note: `primary-container` on `surface` is about 2.9:1, so use it for fills and borders, never for body text; use `primary` for violet text.

## Typography

Source: `tailwind.config.mjs` (`fontFamily`), `src/layouts/BaseLayout.astro`.

| Token | Value | Usage |
| --- | --- | --- |
| `font-heading` | `"Space Grotesk Variable", "Space Grotesk", sans-serif` | Headlines, logo, stats |
| `font-body` | `"Inter Variable", Inter, sans-serif` | Body, UI (set on `body`, with `antialiased`) |

Hero scale in use (`src/components/Hero.astro`): h1 `text-5xl` / `sm:text-6xl` / `md:text-8xl`, bold, `tracking-tighter`, `leading-[0.95]`; subtitle `text-lg md:text-xl` with `leading-relaxed`; stats `text-3xl md:text-4xl` bold heading; stat label `text-sm`; nav links `text-sm`; logo `text-xl` bold.

## Spacing

Source: `Hero.astro`, `Navbar.astro`.

| Token | Value | Usage |
| --- | --- | --- |
| `container` | `max-w-7xl` (1280px) | Content width |
| `gutter` | `px-4 sm:px-6 lg:px-8` (16 / 24 / 32px) | Horizontal page padding |
| `nav-height` | `h-16` (64px) | Fixed navbar height |
| `hero-padding-y` | `py-20` (80px) + `pt-16` | Hero vertical padding |
| `gap-stats` | `gap-8 md:gap-12` (32 / 48px) | Between stats |
| `gap-cta` | `gap-4` (16px) | Between buttons |
| `stack-after-block` | `mb-6` / `mb-8` / `mb-10` | Space after h1 / badge / subtitle and stats |

## Radius

| Token | Value | Usage |
| --- | --- | --- |
| `rounded-lg` | `8px` | Buttons, tooltip |
| `rounded-full` | `9999px` | Badge, WhatsApp button, dots |

## Shadows

| Token | Value | Usage |
| --- | --- | --- |
| `neon-glow` | `0 0 40px rgba(124, 58, 237, 0.2)` | Violet halo (`BaseLayout.astro` global class) |
| `nav-scrolled` | `shadow-lg shadow-primary-container/10` | Navbar after scroll |
| `float-button` | `shadow-lg` | WhatsApp button, tooltip |

## Effects (global classes)

Source: `src/layouts/BaseLayout.astro`.

| Token | Value | Usage |
| --- | --- | --- |
| `glass-card` | `background: rgba(31,31,37,.7); backdrop-filter: blur(24px); border: 1px solid rgba(149,141,161,.1)` | Scrolled navbar, mobile menu |
| `gradient-text` | `linear-gradient(135deg, #d2bbff, #4cd7f6)` clipped to text | Hero "convierten" |
| `bg-grid` | `60px` grid lines `rgba(74,68,85,.05)` | Hero background |

## Motion

Source: `BaseLayout.astro` (reveal script), Tailwind defaults used in `Hero.astro` and `WhatsAppButton.astro`.

| Token | Value | Usage |
| --- | --- | --- |
| `reveal` | `opacity 600ms ease, transform 600ms ease`; start `translateY(20px)`; IntersectionObserver threshold `0.1` | `[data-reveal]` fade-in |
| `transition-fast` | `300ms` (`duration-300`, Tailwind default easing `cubic-bezier(0.4, 0, 0.2, 1)`) | Navbar, hover color/transform, tooltip opacity |
| `hover-scale` | `scale(1.1)` over `300ms` | WhatsApp button hover |
| `ping` | `1s cubic-bezier(0, 0, 0.2, 1) infinite` | Hero availability dot |
| `pulse` | `2s cubic-bezier(0.4, 0, 0.6, 1) infinite` | WhatsApp glow |
| `smooth-scroll` | `scroll-behavior: smooth` | `html` |

Reduced motion: `html` uses `scroll-behavior: auto`, and `[data-reveal]` skips the animation and stays visible. Artboards extend this to every animation (stop loops, snap to end state).

## Components

- **Navbar** (`Navbar.astro`): fixed, 64px, logo `Dark` in `on-surface` + `Dev` in `primary-container`; links `text-sm` `on-surface-variant`, hover `primary`; CTA "Contáctame" in `primary-container` fill, `on-primary-container` text, `rounded-lg`, `px-5 py-2`, hover `brightness-110`; below `md` a hamburger button (three 24x2px bars) opens a `glass-card` menu.
- **Primary button** (`Hero.astro`): `primary-container` fill, `on-primary-container` text, `px-6 py-3`, `rounded-lg`, `font-medium`, hover `brightness-110`.
- **Secondary button** (`Hero.astro`): 1px `outline-variant` border, `on-surface` text, same size, hover border and text `primary`.
- **Badge** (`Hero.astro`): `surface-container` fill, 1px `outline-variant/20` border, `rounded-full`, `px-4 py-1.5`, `text-sm`.
- **Floating WhatsApp button** (`WhatsAppButton.astro`): fixed `bottom-8 right-8` (32px), 64px circle, `#25D366`, white glyph, tooltip "¡Escríbeme!" on hover, `aria-label="Enviar mensaje por WhatsApp"`, z-index 100.
