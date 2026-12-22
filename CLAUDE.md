# iThing website

Bilingual (English/Arabic) corporate website for iThing Smart Business Solutions (أبعاد لتطوير حلول الأعمال الذكية), offices in Amman and Dubai.

## Stack

- Next.js (App Router), TypeScript strict, Tailwind CSS, pnpm, Node LTS (see `.nvmrc`).
- next-intl with `/en` and `/ar` routes; Arabic is right-to-left.
- Backend and CMS are not chosen yet: pages read content only through `src/lib/content/*`, and the contact form submits only through `submitLead()` in `src/lib/leads.ts`.

## Design

Follow the `ithing-ui` skill in `.claude/skills/ithing-ui/`. The approved design is `.claude/skills/ithing-ui/reference/ithing-remake.html`; match it when building pages and sections.

## Commands

- `pnpm dev` - local server at http://localhost:3000
- `pnpm build` - production build
- `pnpm lint`, `pnpm exec tsc --noEmit` - checks to run before committing

## Conventions

- No hard-coded UI text: use `messages/en.json` and `messages/ar.json`, always both.
- Logical spacing classes only (`ms-`, `me-`, `ps-`, `start-`, `end-`), never left/right, so RTL works.
- Small, focused commits with messages like `feat:`, `fix:`, `content:`.
