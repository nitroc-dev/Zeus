# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev           # Start dev server (Turbopack is the default in Next 16)
pnpm build         # Production build (also type-checks)
pnpm test:e2e      # Playwright smoke tests; needs `pnpm build` first
pnpm lint          # Check with Biome
pnpm lint:fix      # Auto-fix lint issues
pnpm format        # Format with Biome
```

The package manager is **pnpm** (pinned in `package.json` `packageManager`); Node 24 (`.nvmrc`). Husky + lint-staged run `biome check --write` on staged files before each commit; CI (`.github/workflows/ci.yml`) runs lint, build and the smoke tests on every push and PR. Dependabot opens grouped weekly dependency PRs.

The only tests are the smoke tests in `e2e/`: every page renders in the right language without console errors (this catches CSP breaks), the `/en` and `/contact` redirects, security headers, 404s and preview images. Update them when routes or redirects change.

## Architecture

This is a **Next.js 16 portfolio** (project name: Zeus) for a full-stack developer named Corentin, deployed at `nitroc.xyz`.

### Internationalization (i18n)

The app uses `next-intl` with two locales: `en` (default) and `fr`. English is served without a prefix (`/`, `/uses`) and French under `/fr/...`; `/en/...` URLs permanently redirect to the unprefixed ones (see `next.config.ts`). The proxy in [src/proxy.ts](src/proxy.ts) handles locale detection and routing.

- Routing config: [src/i18n/routing.ts](src/i18n/routing.ts)
- Translation files: [messages/en.json](messages/en.json) and [messages/fr.json](messages/fr.json)
- All user-facing strings must have entries in both locale files. Keys are type-checked against `en.json` ([src/i18n/types.d.ts](src/i18n/types.d.ts)), and [src/i18n/messages-parity.ts](src/i18n/messages-parity.ts) fails the build if `en.json` and `fr.json` keys differ

### Data Layer

Content lives in [src/content/](src/content/): one file per project in `projects/` (order set in `projects/index.ts`), plus `skills.ts`, `experiences.ts` and `uses.ts`. Every object that carries text is `Localized<Shared, Text>` (see [src/types/index.ts](src/types/index.ts)): shared fields at the top, then `en: {...}` and `fr: {...}` blocks of the same type, so a missing French field fails the build. Nested text (a project's `god`, `techStack` items, uses items) follows the same rule.

Pages read content only through the getters in [src/lib/data.ts](src/lib/data.ts) (`getProjects(locale)`, `getProject(id, locale)`, `getSkills`, `getExperiences`, `getUses`), which return it already resolved for the locale via `localize()` ([src/lib/localize.ts](src/lib/localize.ts)). Components read plain fields (`project.name`, `god.why`) and never pick a language themselves. A project's `content` field holds an optional Markdown case study.

UI strings (not content) go in `messages/en.json` and `messages/fr.json`.

### Page Structure

- `src/app/layout.tsx` - root layout (metadata only, passes through children)
- `src/app/[locale]/layout.tsx` - locale layout with `NextIntlClientProvider`, `Header`, `Footer`, `Analytics`, `SpeedInsights`
- `src/app/[locale]/page.tsx` - home page composing the sections
- `src/app/[locale]/projects/[id]/page.tsx` - project detail page (there is no projects index page)
- `src/app/[locale]/about/page.tsx`, `uses/page.tsx`, `privacy/page.tsx` - static pages
- Each route has an `opengraph-image.tsx` that generates its preview image

### Components

- `src/components/sections/` - page sections (Hero, Projects, Currently). There is no contact page: the email lives in the hero facts and `/contact` redirects to `/`
- `src/components/navigation/` - Header, Footer
- `src/components/project-detail/` - sub-components for the project detail page
- `src/components/god-emblem/` - line SVG mark per project god (bolt, sun, crescent), keyed by `Project.god.id`. Every project is named after a Greek god; its `god` field (Greek name, domain, why) feeds the emblem, the "The name" section and the jump menu
- `src/components/ui/` - small shared primitives (scroll-to-top) — flat files, intentional exception to folder convention

#### Component folder convention

Every component lives in its own named folder with an `index.tsx` that uses a **named export**:

```
component-name/
  index.tsx   ← export function ComponentName(...)
  props.ts    ← export interface ComponentNameProps {...}  (only when the component has external props)
```

Rules:
- Always **named exports** — never `export default`
- `props.ts` is only created when the component receives props from a caller; zero-prop components (server components that fetch their own data, layout wrappers) omit it
- `ui/` is the only exception: it keeps flat `.tsx` files

### Styling

The site uses the **Personal Design System** (same as Helios). Tokens live in `src/styles/ds/` (copied from Helios `src/styles/ds/`; update them there first, then copy). `src/styles/ds/components.css` holds only the `ds-btn` and `ds-tag` rules.

- Colours: use DS semantic tokens (`--bg`, `--surface-*`, `--text-1..3`, `--line*`, `--accent*`, `--ok/--warn`). The older `--navy-*`, `--text-p-*` and `--portfolio-*` names in `globals.css` are aliases of them.
- Type: sizes come from `--fs-1..6` only (`text-[length:var(--fs-3)]`); page titles are the one deliberate exception. Inter + JetBrains Mono via `next/font`.
- Buttons are `ds-btn ds-btn--md|lg ds-btn--primary|secondary|ghost`; chips are `ds-tag`.
- No gradients, glows, eyebrow labels or card grids; lists and hairlines instead.

Tailwind CSS v4 for layout utilities. The linter is **Biome** (not ESLint/Prettier).

### Environment Variables

None required. The site has no server-side integrations.
