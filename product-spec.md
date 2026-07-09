# Product Spec — The Corporate Supplier Sustainability Portal 2026

**Version:** 1.0
**Date:** 9 July 2026
**Author:** Cynthia (Interim ESG Manager, The Corporate)
**Status:** Confirmed

---

> **How to use this template**
> Fill in every section that applies to your tool. Sections marked **CONDITIONAL** can be skipped if the condition does not apply. When complete, this document is handed to the Project Governor skill to produce a CLAUDE.md. This is a Tier 1 tool: no Supabase, no database, no backend. Claude Code builds a static front-end and deploys it to Netlify.

---

## Section 1 — Tool Summary

**Tool name:** The Corporate Supplier Sustainability Portal 2026

**What it does:** A single public web page that onboards The Corporate's Tier 1 suppliers into the 2026 Supplier Engagement Programme. It explains what The Corporate is asking, why it matters, and routes each supplier down one of two submission paths through an interactive decision tree — all without anyone walking the supplier through it.

**Who uses it:** The Corporate's 500+ Tier 1 suppliers (procurement, sustainability, and account contacts at supplier companies), landing cold from an emailed link. Secondary readers: The Corporate's own Procurement and Account Managers who share the link.

**Why it exists:** 71% of The Corporate's carbon footprint sits in the value chain, and the company cannot meet its net-zero commitment or its CSRD reporting obligations without supplier data. A self-service portal replaces manual, walked-through onboarding, presents the ask as a partnership rather than an audit, and routes suppliers cleanly to either recognise an existing EcoVadis rating or complete a single offline assessment.

**Build status:** First build — no prior version.

---

## Section 2 — Classification

This section defines the architecture of the tool. Every downstream decision follows from this.

### Data Model

**Decision:** D1

| Label | What it means | This tool? |
|-------|--------------|-----------|
| D1 — Hardcoded | All data is written into the code by the developer. Users cannot input anything that persists. The tool displays what the developer put in. | Yes |
| D2 — Session | Data enters the tool during use and disappears when the tab closes. No database. Covers both uploaded files and form inputs. | No |
| D3 — Persisted | Data is written to a database and survives after the session ends. Supabase is required. | No |

**Reason:** All page content is written in from the three source documents. The decision tree only reveals and highlights pre-written content; the supplier submits nothing through the page (scorecard and completed questionnaire are returned by email outside the tool), so nothing is entered, calculated, or stored.

**D3 is triggered if any of the following are true — check all that apply:**
- [ ] Data must be retrievable after the session ends
- [ ] Multiple sessions contribute to the same dataset
- [ ] An audit trail or history is needed
- [ ] Data submitted by one person must be visible to another
- [ ] Results must be accessible via a URL after the session ends
- [ ] Files uploaded by users must be stored and retrievable later

*None apply — D1 confirmed.*

---

### Access Model

**Decision:** A1

| Label | What it means | This tool? |
|-------|--------------|-----------|
| A1 — Public | Anyone with the URL can use it. No login, no account required. | Yes |
| A2 — Authentication | Users must log in. All logged-in users see the same thing and have the same permissions. | No |
| A3 — Authorization | Users must log in and have different roles. Different roles see different data or have different permissions. | No |

**Reason:** The portal link is distributed openly to 500+ external supplier contacts and must work for anyone who receives it, with no account, login, or gatekeeping.

> **Promotion rule:** Auth requires a database. If the access model is A2 or A3, the data model is D3 — even when all displayed content is fixed. D1/D2 combined with A2/A3 are not valid classifications; they resolve to D3. *Not triggered here — A1.*

---

### If Access Model is A2 — complete both questions

N/A — this tool is A1.

---

### If Access Model is A3 — define all roles

N/A — this tool is A1.

---

### Tier

**Tier:** 1

| Tier | D+A combination | Stack | Deployment |
|------|----------------|-------|------------|
| 1 | D1+A1 or D2+A1 | Netlify only | Netlify |
| 2 | D3+A1 | Netlify + Supabase (no auth) | Netlify |
| 3 | D3+A2 or D3+A3 | Netlify + Supabase (auth + RLS) | Netlify |

*D1 + A1 → Tier 1. A fixed public front-end with no database and no accounts — the simplest architecture in the framework.*

---

### Standalone or Stack

**This tool is:** Standalone — it does not share a database with any other tool.

---

## Section 3 — Arms

Arms are capabilities added to the tool. They do not change the tier. Mark each arm active or not, and complete the detail only for active arms.

---

### AI API Arm

**Active:** No

---

### Export Arm

**Active:** No

> Note: the page offers a downloadable Excel questionnaire, but this is a **static file bundled into the build** and served as a direct download link — not a generated export. It requires no Export arm.

---

### Email Arm

**Active:** No

> Note: both submission routes use `mailto:` links that open the supplier's own email client, pre-addressed to The Corporate's submission inbox. The page itself sends nothing — no server, no Resend, no email service. This is a plain hyperlink, not an Email arm.

---

### Scheduled Automation Arm

**Active:** No

---

## Section 4 — Stack and Deployment

### All Tiers

| Detail | Answer |
|--------|--------|
| Frontend framework | React + Vite + Tailwind |
| Deployment target | Netlify |
| Netlify MCP | Not active — the Netlify connector could not be set up. Deployment is manual: after the build, push to the GitHub repo, then connect that repo to Netlify once in the Netlify dashboard, which deploys it. There are no environment variables to set (no backend, no keys). |

**GitHub — pre-build requirement for all Tier 1, 2, and 3 tools:**
The user creates the GitHub repo before the first Claude Code session. The product-spec.md, CLAUDE.md, and PROGRESS.md must be uploaded to the repo root before Claude Code opens, along with the `the-corporate-brand` skill file. Claude Code assumes the repo exists, commits changes regularly, and pushes to main. It does not create or configure the repo.

---

### CONDITIONAL: Supabase project — only complete if Tier 2 or Tier 3

N/A — Tier 1. No Supabase project, no database.

---

### CONDITIONAL: Only complete if this tool is part of a stack

N/A — standalone tool.

---

## Section 5 — Data Architecture

### CONDITIONAL: Only complete if Data Model is D3

N/A — this tool is D1. No database, no tables, no stored data.

---

## Section 6 — Access and Permissions

N/A — this tool is A1 (public, no login). No authentication, no roles, no RLS policies.

---

## Section 7 — GDPR

### MANDATORY DECISION: Complete this section for every D3 tool.

**GDPR outcome:** Not applicable — this is a D1 / A1 tool. It has no database, no forms, and no uploads, and it collects no personal data whatsoever. The `mailto:` links open the supplier's own email client; any personal data the supplier then sends by email is handled under The Corporate's existing email and privacy practices, entirely outside this tool.

> GDPR section is filled for D3 tools. This tool is D1, so it is confirmed not applicable.

---

## Section 8 — Screen and UI Structure

Single-page application. One continuous scrolling page composed of six stacked sections, in this exact order. No routing between pages; the decision tree updates in place.

### 1. Hero — Intro and Headline Figures

- **Purpose:** State what the portal is and anchor it with The Corporate's key numbers.
- **What is visible:** A headline stating this is The Corporate's Supplier Sustainability Portal for the 2026 engagement programme; a one-line supporting statement; and four large, prominent stat figures displayed together:
  - **690,000 tCO2e** — total footprint (2023)
  - **71%** — of it in Scope 3 (our value chain)
  - **2045** — net-zero target year
  - **500+** — Tier 1 suppliers
- **User actions:** Read; scroll. (Optional: a subtle scroll cue or anchor to the "What you do now" section.)
- **What happens next:** Supplier scrolls into the Why section.

### 2. Why — Why We Are Asking

- **Purpose:** Explain the rationale as a partnership, not a demand.
- **What is visible:** Short narrative content drawn only from the charter and strategy, covering four points in plain language: (a) value-chain exposure — most of the footprint sits with suppliers, so supplier decarbonisation is the largest lever The Corporate holds; (b) the net-zero-by-2045 ambition and the shared journey toward it; (c) CSRD readiness as context — from the 2026 reporting cycle The Corporate must report value-chain performance, and cannot report what it cannot see; (d) shared-journey / partnership framing — this is the start of a working relationship, and strong performers earn preferential standing.
- **Copy constraints:** Plain priority themes only — climate, pollution, water, circular economy, people, governance. Reference CSRD readiness as context. **Do not print any reporting-standard codes anywhere** (no ESRS/E-S-G codes, no policy reference codes such as POL-ENV-001 or TC-GOV-014). Tone strategic, general, partnership-first.
- **User actions:** Read; scroll.
- **What happens next:** Supplier scrolls into How it works.

### 3. How It Works — The Smart Intake Model

- **Purpose:** Explain the efficiency rule so the supplier understands there are two routes and only one applies to them.
- **What is visible:** A concise explanation of Smart Intake: The Corporate recognises existing standards, so a supplier holding a valid EcoVadis scorecard is exempt from the full assessment and simply shares it; every other supplier completes one single, structured assessment — once, clearly. Framed as reducing supplier burden.
- **User actions:** Read; scroll.
- **What happens next:** Supplier scrolls into the decision tree.

### 4. What You Do Now — Interactive Two-Route Decision Tree

- **Purpose:** Route the supplier to the correct submission path with a single question.
- **What is visible:**
  - A single qualification question: **"Do you hold a valid EcoVadis scorecard issued within the last 12 months?"** with two buttons: **Yes** and **No**.
  - Beneath the question, two path cards sit **side by side**:
    - **Path A — EcoVadis:** heading and short instruction to submit or share the existing valid scorecard. Primary action: a `mailto:` link/button addressed to The Corporate's submission inbox (see placeholders) that opens the supplier's email client with a helpful pre-filled subject line.
    - **Path B — Full Assessment:** heading and short instruction to download the Excel questionnaire, complete it offline, and send it back. Two actions: (1) a **Download the questionnaire** button that downloads the bundled Excel file; (2) a `mailto:` link/button addressed to the same submission inbox to return the completed file.
  - A **Reset** control.
- **User actions:**
  - The supplier clicks **Yes** or **No**.
  - On **Yes** → Path A (EcoVadis) is visually **highlighted/emphasised** and Path B is visibly **dimmed/de-emphasised**.
  - On **No** → Path B (Full Assessment) is highlighted and Path A is dimmed.
  - **Reset** returns both paths to the neutral, equal, undimmed state and clears the answer.
  - Clicking a `mailto:` link opens the supplier's own email client. Clicking Download starts the Excel file download.
- **What happens next:** The supplier acts within their own email client / downloads the file. The page itself takes no further action and stores nothing.
- **Behaviour notes for the build:** Highlight and dim are visual states only (e.g. opacity, border, elevation) — both paths remain readable and, ideally, still actionable even when dimmed (dimming communicates "this one isn't yours", it does not disable). State is held in React component state for the session only; nothing persists.

### 5. What Happens Next — Programme Timeline

- **Purpose:** Show the supplier the four-stage programme timeline so they understand the deadline and what follows.
- **What is visible:** A four-step timeline, in order, using exactly these labels and dates from the charter:
  1. **Portal Launch** — April 2026
  2. **Data Submission** — deadline 30 September 2026
  3. **Review & Scoring** — Q4 2026
  4. **Partnership Plans** — Q1 2027
  Each step may carry a short plain-language descriptor drawn from the charter (e.g. Data Submission is the 100% Tier 1 response target date). The 30 September 2026 deadline should be the visually prominent step.
- **User actions:** Read; scroll.
- **What happens next:** Supplier scrolls into the resources row and footer.

### 6. Resources Row and Footer

- **Purpose:** Give supporting links and close the page with the brand footer.
- **What is visible:**
  - A short **resources row** with three items: **Supplier Code of Conduct** (bundled file download), **Global Environmental Policy** (bundled file download), and **EHS help desk** (a `mailto:` link to the same shared submission inbox).
  - A **brand footer** carrying The Corporate identity and a **confidentiality line** (the source material is marked Confidential · Internal — the footer should carry an appropriate confidentiality statement).
- **User actions:** Download a policy file; open the EHS help desk email.
- **What happens next:** End of page.

---

## Section 9 — Logic and Calculations

### CONDITIONAL: Only complete if the tool calculates, scores, or applies decision rules

**What is calculated or scored:** Nothing is scored or calculated. The only logic is a two-branch decision tree.

**Inputs:** One user choice — the answer (Yes / No) to the single qualification question.

**Formula or rules:**
- Answer = **Yes** → highlight Path A (EcoVadis); dim Path B.
- Answer = **No** → highlight Path B (Full Assessment); dim Path A.
- **Reset** → clear the answer; both paths return to the neutral, equal state.

**Output:** A visual UI state (which path is emphasised). No number, grade, or stored result.

**Edge cases:**
- No answer selected yet (initial load): both paths shown neutral and equal, nothing dimmed.
- Supplier changes their answer: the highlight/dim simply switches to match the new answer — no confirmation step needed.
- Reset is always available once an answer has been given.

---

## Section 10 — Brand and Visual Direction

**Brand reference:** Brand skill file — `the-corporate-brand`. Upload it flat to the repo root; Claude Code installs it to `.claude/skills/` in the first session and reads it before writing any UI or copy. **Claude Code must apply The Corporate brand identity (colours, typography, tone, components) as defined in that skill** — do not use a neutral default.

**Visual feel:** Professional and corporate; board-ready; consistent with the styling of the two source PDFs (The Corporate document identity). Partnership-first tone in the copy, strategic and general.

**Reference or inspiration:** The three source documents — the Supplier Engagement Programme 2026 Program Charter and the Procurement Sustainability Strategy 2026 — are the source of truth for figures, dates, framing, and requirements. Do not invent figures, dates, or requirements; do not print reporting-standard codes on the page.

---

## Section 11 — API and Credentials

This tool connects to **no external services**. It has no backend, no database, no AI, no email service, and no API keys of any kind.

| Service | What it does in this tool | Key required | Where key is stored |
|---------|--------------------------|-------------|-------------------|
| — | None | None | None |

> **Security rule — no exceptions:** No API key, token, password, or credential may appear in any HTML file, any JavaScript file, or any file committed to GitHub. This tool has no credentials at all, so there is nothing to store. The only external destinations are `mailto:` links (which carry no secrets) and bundled static file downloads.

**Credentials readiness:** None required — no accounts to create before the build.

---

## Section 12 — Out of Scope — Phase 2

Claude Code will not build anything listed here.

| Deferred feature | Reason it is deferred |
|-----------------|----------------------|
| In-portal questionnaire (filling the assessment inside the page) | Explicitly excluded by the builder — suppliers complete the Excel file offline and return it by email. |
| CSV upload / file upload in the portal | Explicitly excluded by the builder — no submission is captured by the page. |
| Any database, saved progress, or stored submissions | Out of scope per the charter's launch phase and the builder's instruction — the portal collects nothing in-session. |
| Automated EcoVadis validation or supplier scoring | Out of scope for this phase per the charter — handled by The Corporate's own process, not the page. |
| Server-sent email / notifications | Not needed — submission is via the supplier's own email client through `mailto:` links. |

---

## Section 13 — Acceptance Criteria

| # | What to verify | Expected result | Done? |
|---|---------------|-----------------|-------|
| 1 | Hero renders with the four headline figures | 690,000 tCO2e, 71% Scope 3, net-zero 2045, and 500+ Tier 1 suppliers all display large and correct | [x] |
| 2 | Why section content | Covers value-chain exposure, net-zero ambition, CSRD readiness as context, and partnership framing — in plain themes, with **no reporting-standard codes anywhere on the page** | [x] |
| 3 | How it works section | Explains Smart Intake: valid EcoVadis scorecard exempts; everyone else completes one structured assessment | [x] |
| 4 | Decision-tree question and buttons | The exact question renders with Yes / No buttons and two side-by-side path cards | [x] |
| 5 | "Yes" behaviour | Clicking Yes highlights Path A (EcoVadis) and visibly dims Path B | [x] |
| 6 | "No" behaviour | Clicking No highlights Path B (Full Assessment) and visibly dims Path A | [x] |
| 7 | Reset behaviour | Reset returns both paths to the neutral equal state and clears the answer | [x] |
| 8 | Path A action | The EcoVadis `mailto:` link opens the email client addressed to the submission inbox | [x] |
| 9 | Path B actions | The Download button downloads the bundled Excel questionnaire; the `mailto:` link opens the email client to return it | [x] |
| 10 | Timeline section | Shows the four steps in order with exact labels/dates: Portal Launch (April 2026), Data Submission (30 September 2026), Review & Scoring (Q4 2026), Partnership Plans (Q1 2027) | [x] |
| 11 | Resources row | Code of Conduct and Global Environmental Policy download as bundled files; EHS help desk opens the `mailto:` link | [x] |
| 12 | Footer | Carries The Corporate brand identity and a confidentiality line | [x] |
| 13 | Brand applied | The Corporate brand skill is applied throughout — not a neutral default | [x] |
| 14 | No backend / no data | The page makes no network calls to any API or database and stores nothing | [x] |
| 15 | Deploys and is accessible | Live Netlify URL loads correctly on desktop and mobile | [ ] — pending Netlify connect, see PROGRESS.md |
| 16 | Placeholders resolved | The submission `mailto:` address, the Excel filename, and the two policy files are the real assets (or clearly-marked placeholders the builder swaps before go-live) | [x] — placeholders clearly marked, see PROGRESS.md |

---

## Section 14 — Build Path

**This tool's tier:** Tier 1

---

### Pre-build steps — complete these before opening Claude Code

- [ ] Tool Architect skill — interview complete, this spec is written and confirmed by the builder ✅
- [ ] Project Governor skill — CLAUDE.md and PROGRESS.md produced from this spec
- [ ] GitHub repo created by the builder
- [ ] product-spec.md uploaded to the GitHub repo root
- [ ] CLAUDE.md uploaded to the GitHub repo root
- [ ] PROGRESS.md uploaded to the GitHub repo root
- [ ] `the-corporate-brand` skill file uploaded to the GitHub repo root
- [ ] Bundled assets ready to drop into the build: the Excel questionnaire file, the Supplier Code of Conduct file, and the Global Environmental Policy file (real files or clearly-named placeholders)
- [ ] Submission inbox email address confirmed (real address or clearly-marked placeholder) for the `mailto:` links
- [ ] Netlify connected to the GitHub repo (Netlify MCP is not active — this is a manual one-time connection in the Netlify dashboard)
- [ ] No credentials required — nothing to prepare

> Claude Code organizes these files into the correct folder structure (docs/, .claude/skills/) automatically at the start of the first session.

---

### Tier 1 — build session

- [ ] Open Claude Code in the project folder (GitHub repo connected to Netlify)
- [ ] Claude Code runs First Session Setup: creates docs/, moves reference files, installs the `the-corporate-brand` skill
- [ ] Claude Code reads product-spec.md, CLAUDE.md, and PROGRESS.md, and reads the brand skill before writing any UI or copy
- [ ] Claude Code builds the single-page portal (six sections, interactive decision tree, bundled downloads, `mailto:` links)
- [ ] Test locally before deploying — verify all 16 acceptance criteria
- [ ] **Netlify MCP not active:** push to main → connect the repo to Netlify once in the dashboard → Netlify deploys. There are no environment variables to add.

---

## Section 15 — Open Questions

| Question | Who answers it | Blocking? |
|----------|---------------|-----------|
| What is the real submission inbox email address for the `mailto:` links (shared for submissions and EHS help desk)? | Builder | No — build with a clearly-marked placeholder; swap before go-live |
| What are the final Excel questionnaire file, Code of Conduct file, and Global Environmental Policy file to bundle? | Builder | No — build with clearly-named placeholder files; swap before go-live |
| Exact confidentiality wording for the footer | Builder | No — Claude Code drafts an appropriate line from the source docs; builder confirms |

---

## Section 16 — Tool Version History

| Version | Date | What changed in the tool |
|---------|------|--------------------------|
| v1.0 | 9 July 2026 | Initial build |

---

*This spec is written for Claude Code. It assumes zero prior context. Every decision, rule, and requirement must be explicit enough that the builder can hand this document to Claude Code without a single verbal explanation.*
