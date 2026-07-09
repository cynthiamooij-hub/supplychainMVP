# PROGRESS.md — The Corporate Supplier Sustainability Portal 2026

## Status: Build complete — ready for Netlify connect and placeholder swap

## Log

**9 July 2026**
- Read `product-spec.md`, both source PDFs, and the brand skill.
- Organized repo: source PDFs + Excel questionnaire moved to `docs/`; brand skill installed to `.claude/skills/the-corporate-brand/`.
- Found Node.js/npm not installed on the build machine. Builder installed Node.js; build proceeded with the specced React + Vite + Tailwind stack.
- Scaffolded Vite + React + Tailwind, wiring brand tokens (colors, type scale, spacing, component classes) from `.claude/skills/the-corporate-brand/SKILL.md` directly into `src/index.css`.
- Built all six page sections (Hero, Why, How It Works, Decision Tree, Timeline, Resources + Footer) per Section 8 of the spec.
- Generated two placeholder PDFs (`scripts/make-placeholder-pdfs.mjs`) for the Supplier Code of Conduct and Global Environmental Policy, since only the Excel questionnaire was supplied as a real source file. The Excel file is bundled as-is, unmodified.
- Ran the app in-browser (Vite dev server) and verified all 16 acceptance criteria (see below).
- Ran `npm run build` — production build succeeds cleanly, bundled downloads present in `dist/downloads/`.
- Initialized git and committed the build.

## Known deviations / placeholders (swap before go-live)

Per spec Section 15 (Open Questions), these are non-blocking and were built with clearly-marked placeholders:

| Item | Placeholder used | Real value needed |
|---|---|---|
| Submission inbox / EHS help desk email | `supplier.sustainability@the-corporate.example` (`.example` is an RFC 2606 reserved, non-deliverable domain — chosen so the placeholder is obviously fake but the `mailto:` link still works for testing). Set in `src/siteConfig.js`. | Real inbox address |
| Supplier Code of Conduct file | `public/downloads/The_Corporate_Supplier_Code_of_Conduct_2026-PLACEHOLDER.pdf` — one-page PDF, clearly labeled "PLACEHOLDER FILE — NOT FOR DISTRIBUTION" | Real "The Corporate Supplier Code of Conduct 2026" file, same filename (minus `-PLACEHOLDER`) or update `src/siteConfig.js` |
| Global Environmental Policy file | `public/downloads/The_Corporate_Global_Environmental_Policy-PLACEHOLDER.pdf` — same treatment | Real "The Corporate Global Environmental Policy" file |
| Excel questionnaire | **Real file** — `public/downloads/The_Corporate_Supplier_Questionnaire_2026.xlsx`, copied from `docs/` as-is | None — already final |

## Acceptance criteria — verified 9 July 2026 (in-browser, Vite dev server)

| # | Verified | Notes |
|---|---|---|
| 1 | ✅ | 690,000 / 71% / 2045 / 500+ all render in Hero |
| 2 | ✅ | Why section covers all four themes; page text scanned programmatically for ESRS/E1-G1/POL-ENV-001/TC-GOV-014 — zero matches |
| 3 | ✅ | Smart Intake explained (exemption + single assessment) |
| 4 | ✅ | Exact question text renders with Yes/No buttons and two side-by-side cards |
| 5 | ✅ | Clicking Yes: Path A opacity 1 / 1px border, Path B opacity 0.45 |
| 6 | ✅ | Clicking No: Path B opacity 1 / 1px border, Path A opacity 0.45 |
| 7 | ✅ | Reset clears answer; both cards return to opacity 1 / 0.5px border, buttons unpressed |
| 8 | ✅ | Path A mailto href confirmed correct, pre-filled subject |
| 9 | ✅ | Download link fetches 200 (11,848 bytes); return-file mailto href confirmed |
| 10 | ✅ | Four timeline steps render in order with exact labels/dates; 30 Sept 2026 step uses the brand's lime accent badge (Pattern A) |
| 11 | ✅ | Both policy downloads fetch 200 (PDF); EHS mailto href confirmed |
| 12 | ✅ | Footer renders black background, dark-variant logo, confidentiality line |
| 13 | ✅ | Computed styles confirm Playfair Display 700 48px for H1, brand color tokens in use throughout |
| 14 | ✅ | No API/database calls in network log — only static assets and Google Fonts |
| 15 | ⏳ | Local build verified (`npm run build` succeeds); live Netlify URL pending — see Next Steps |
| 16 | ✅ | All placeholders clearly marked and documented above |

Mobile layout also checked at 375px: both grids collapse to a single column, no horizontal overflow.

## Next steps

1. Swap placeholders (email address, two policy PDFs) per the table above.
2. Push this repo to GitHub `main`.
3. Connect the repo to Netlify in the Netlify dashboard (Netlify MCP is not active — this is a one-time manual step). No environment variables needed.
4. Re-check acceptance criterion #15 once the Netlify URL is live.
