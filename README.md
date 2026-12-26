# Free shadcn/ui Blocks & SaaS Starter (MIT)

**Complete websites, Showpiece animations & a coherent shadcn design system — built for teams and AI agents.**

An open-source, MIT-licensed Next.js + React 19 + Tailwind CSS v4 starter packing 17 curated free shadcn/ui blocks and 4 ready-to-run SaaS starter pages (`/` landing, `/pricing`, `/auth`, `/changelog`) from [themes.dev](https://www.themes.dev/?ref=github-free-blocks).

> Pick any of **4 primitive bases** — **Base UI**, **Radix UI**, **React Aria**, or **vercel-labs/ui (`@ui-sdk/react`)** — and keep a consistent design system across every block.

---

## Live Interactive Previews & Tools

- **Live Block Previews (`/frame/<id>/`)** — Test Desktop/Mobile breakpoints, Light/Dark mode, and Style Kits before installing:
  - Hero (`hero-09`): <https://www.themes.dev/frame/hero-09/?ref=github-free-blocks>
  - Pricing (`pricing-15`): <https://www.themes.dev/frame/pricing-15/?ref=github-free-blocks>
  - Pricing Calculator (`pricing-02`): <https://www.themes.dev/frame/pricing-02/?ref=github-free-blocks>
  - Auth Sign-up (`auth-04`): <https://www.themes.dev/frame/auth-04/?ref=github-free-blocks>
  - Showpiece SaaS Launch (`showpiece-flipbook`): <https://www.themes.dev/frame/showpiece-flipbook/?ref=github-free-blocks>
- **Cohesive Style Kits:** Mix blocks without a patchwork UI — <https://www.themes.dev/kits/?ref=github-free-blocks>
- **Visual Theme Studio:** Customise OKLCH tokens, radius, and typography live — <https://www.themes.dev/studio/?ref=github-free-blocks>
- **All 188 Free Items (53 blocks · 130 components · 5 templates):** <https://www.themes.dev/free/?ref=github-free-blocks>

---

## Included in This Starter (`$0` MIT)

### 4 Starter App Routes (`src/app/`)
- `/` (`src/app/page.tsx`) — SaaS landing page (`HeaderBasisfonds`, `HeroFerrow`, `LogosAshgroveKerr`, `FeatureBestek`, `TabsKandor`, `TestimonialsTerplijn`, `CtaInval`, `FooterEarshot`)
- `/pricing` (`src/app/pricing/page.tsx`) — Pricing tiers, interactive usage calculator, comparison table, and FAQ
- `/auth` (`src/app/auth/page.tsx`) — Sign-in (`AuthHazelmere`) & sign-up with live password rules (`AuthLowband`)
- `/changelog` (`src/app/changelog/page.tsx`) — Release changelog & contact form

### 17 Curated Blocks (`src/blocks/`)
`header-06`, `hero-09`, `logos-02`, `features-04`, `feature-tabs-03`, `pricing-15`, `pricing-02`, `comparison-table`, `testimonials-08`, `stats-01`, `faq-06`, `call-to-action-03`, `auth-22`, `auth-04`, `contact-form`, `changelog-01`, `footer-11`

### 13 UI Primitives (`src/components/ui/`)
`avatar`, `badge`, `button`, `card`, `checkbox`, `input`, `label`, `progress`, `separator`, `switch`, `table`, `tabs`, `textarea`

---

## Quick Start

```bash
git clone https://github.com/themesdev/free-shadcn-blocks.git
cd free-shadcn-blocks
pnpm install
pnpm dev
```

Or install any free block straight into an existing project with the shadcn CLI — no account or API key required:

```bash
# Default (Base UI / base-nova)
npx shadcn@latest add https://www.themes.dev/r/ui/hero-09.json

# Radix UI (radix-nova)
npx shadcn@latest add https://www.themes.dev/r/ui/radix/hero-09.json

# React Aria (aria-nova)
npx shadcn@latest add https://www.themes.dev/r/ui/aria/hero-09.json

# vercel-labs/ui (@ui-sdk/react)
npx shadcn@latest add https://www.themes.dev/r/ui/ui-sdk/ui-sdk-hero.json
```

### 4-Base `components.json` Configs (`configs/`)

Copy the matching config from `configs/` into `components.json` to switch your `@themesdev` registry base project-wide:

| Base | Config File | Registry URL |
|---|---|---|
| **Base UI** *(default)* | `configs/components.base.json` | `https://www.themes.dev/r/ui/base/{name}.json` |
| **Radix UI** | `configs/components.radix.json` | `https://www.themes.dev/r/ui/radix/{name}.json` |
| **React Aria** | `configs/components.aria.json` | `https://www.themes.dev/r/ui/aria/{name}.json` |
| **vercel-labs/ui** | `configs/components.ui-sdk.json` | `https://www.themes.dev/r/ui/ui-sdk/{name}.json` |

---

## Upgrade Path: Free MIT → UI Pro

One-time lifetime payment in USD. No subscriptions, unlimited client projects, and all 4 primitive bases included.

| Plan | Price (Once) | What You Get | Link |
|---|---|---|---|
| **Free (MIT)** | **$0** | 53 free blocks, 130 free components, 5 free page templates, Base/Radix/Aria/ui-sdk free registry, Studio | [Browse Free](https://www.themes.dev/free/?ref=github-free-blocks) |
| **UI Pro Blocks** | **$149** | All 2,032 blocks, 574 components, 200 app screens, 60 page templates & 6 flows, Studio export, MCP server, all 4 bases | [Get UI Pro Blocks](https://www.themes.dev/pricing/?ref=github-free-blocks) |
| **UI Pro (All-In)** | **$199** | Everything in UI Pro Blocks **plus** all 38 website themes (Astro **and** Next.js + Sanity Page Builder) **plus** all 23 Showpiece WebGL/scroll templates | [Get UI Pro](https://www.themes.dev/pricing/?ref=github-free-blocks) |
| **UI Pro Team (5 seats)** | **$399** | Full UI Pro all-in license for 5 team members, shared GitHub repo access, unlimited client sites | [Agency & Team Plans](https://www.themes.dev/agencies/?ref=github-free-blocks) |

> Already bought UI Pro Blocks ($149)? Upgrade to UI Pro all-in anytime for the **$50** solo difference.

---

## License

MIT — free for personal and commercial projects. See [`LICENSE`](./LICENSE).
