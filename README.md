# iThing website

The bilingual (English and Arabic) website for iThing Smart Business Solutions, أبعاد لتطوير حلول الأعمال الذكية, with offices in Amman and Dubai.

Built with Next.js (App Router), TypeScript, Tailwind CSS and next-intl.

## Getting started

You need the Node version in `.nvmrc`, and pnpm.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. It redirects to `/en` or `/ar`, depending on the browser's language.

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the local development server |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |
| `pnpm exec tsc --noEmit` | Checks types |

Run the lint and type checks before committing.

## Where things are

| Path | Contents |
|---|---|
| `messages/` | Interface text, in `en.json` and `ar.json` |
| `src/content/` | Page content: the menu, projects, services, case studies, partners, stats and offices |
| `src/lib/content/` | The functions that pages use to read that content |
| `src/lib/leads.ts` | `submitLead()`, the only way the contact form submits |
| `src/app/[locale]/` | Routes and the root layout |
| `src/components/` | `layout` (header, footer), `sections` (the main part of each page) and `ui` (shared pieces) |
| `src/styles/globals.css` | Design tokens for the light and dark themes |
| `public/brand/` | Logo files |

## Making changes

- **Text:** always update English and Arabic together.
- **Layout:** use logical classes (`ms-`, `pe-`, `start-`), never left or right, so that Arabic works right to left.
- **Colours:** only the design tokens exist as Tailwind colours, for example `bg-card` and `text-muted`. Tailwind's default palette is turned off.
- **Design:** the approved design and its rules are in `.claude/skills/ithing-ui/`.

## Adding a page

The menu is in `src/content/navigation.ts`. Every item has an address, such as `/en/services/cybersecurity`, and shows a "being prepared" page until it has one of its own. To build the real page, add `src/app/[locale]/services/cybersecurity/page.tsx`: it takes over automatically.

To add a project to the homepage deck, follow the steps at the top of the list in `src/content/projects.ts`.

`CLAUDE.md` has the full project conventions.

## Before launch

- [ ] Connect the contact form to a backend in `src/lib/leads.ts`. Until then, nothing is sent.
- [ ] Replace the sample cards in `src/content/projects.ts` with real projects.
- [ ] Build the menu pages that still say they are being prepared, or remove them from the menu.
- [ ] Replace the sample partners in `src/content/partners.ts` with confirmed partners and their approved logos.
- [ ] Replace the placeholder case studies in `src/content/cases.ts` with real, client-approved projects.
- [ ] Confirm the figures in `src/content/stats.ts`.
- [ ] Add the Dubai street address in `src/content/company.ts`.
- [ ] Have a native speaker review the Arabic.
