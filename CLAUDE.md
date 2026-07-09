# CLAUDE.md — The Corporate Supplier Sustainability Portal 2026

This file orients Claude Code (or any contributor) working in this repository. Full requirements live in [product-spec.md](product-spec.md) — read it first. This file is a working summary, not a replacement.

## What this is

A Tier 1 static site: one public page that onboards The Corporate's 500+ Tier 1 suppliers into the 2026 Supplier Engagement Programme. No login, no database, no backend, no API keys. All content is hardcoded from the source documents in `docs/`.

## Stack

- React + Vite + Tailwind CSS
- Deployed to Netlify as a static build (no serverless functions, no env vars)
- No Supabase, no auth, no external APIs

## Source of truth

- `docs/Procurement Sustainability Strategy 2026 - The Corporate.PDF` — priority themes, targets, regulatory context. Do not print ESRS/policy codes (E1, POL-ENV-001, TC-GOV-014, etc.) anywhere on the page — the spec explicitly forbids this even though the source PDF contains them.
- `docs/Supplier Engagement Programme 2026 - Program Charter - The Corporate.PDF` — the four headline stats, the Smart Intake model, the two supplier routes, and the programme timeline.
- `docs/The_Corporate_Supplier_Questionnaire_2026.XLS` — the real bundled Excel download for Path B.
- `.claude/skills/the-corporate-brand/SKILL.md` — mandatory brand system (colors, type, spacing, components, voice). Read before writing any UI or copy. Do not use a neutral/default design.

## Hard constraints

- No reporting-standard codes on the page (no ESRS codes, no POL-ENV-001, no TC-GOV-014).
- No invented figures, dates, or requirements — everything traces to the two source PDFs.
- No forms, no file uploads, no persisted state. `mailto:` links and static file downloads only.
- No API keys or credentials anywhere in the repo — there are none to store.
- The decision tree (Section 4) is the only interactive logic: Yes/No toggles which of two path cards is highlighted vs. dimmed; Reset clears it. All state is local React state, session-only.

## Placeholders in this build

Two of the three bundled downloads referenced in the spec (Supplier Code of Conduct, Global Environmental Policy) were not supplied as source files — only the Excel questionnaire was. Placeholder files stand in for the other two, clearly marked, along with a placeholder submission-inbox email address (`@the-corporate.example` — reserved placeholder TLD per RFC 2606, guaranteed non-deliverable). See PROGRESS.md and Section 15 of the spec for what to swap before go-live.

## Structure

```
docs/              reference source PDFs + Excel questionnaire (not shipped, not part of the build output)
public/downloads/  bundled files shipped with the site (Excel questionnaire, placeholder policy PDFs)
src/               React app
```

## Commands

```
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## Deployment

Netlify MCP is not active. Push to `main`, then connect this repo to Netlify once in the Netlify dashboard. No environment variables required.
