# AGENTS.md — Fan SW Public Website (`fanduhrun/fansw-site`)

Works with **Antigravity (`agy`)**, **GitHub Copilot**, and **OpenAI Codex**.

## Purpose & Boundaries

- **What this repo owns:** The **PUBLIC** company, product overview, parent/student/teacher guides, App Store / Google Play support pages, and privacy policies for Fan SW, LLC, hosted on GitHub Pages at **`https://fansw.dev`** (via `CNAME`).
- **What this repo does NOT own:**
  - App source code lives in `fanduhrun/SSATPrep` (Word Quest), `fanduhrun/student-musician-manager` (Libretto), and `carafan08/APlusPractice`.
  - This is an **informational site only** — never add a playable web preview of Word Quest or host app binaries here without an explicit owner decision.

## Verified Commands (Node >= 22)

```sh
node scripts/check-site.mjs   # verifies CNAME, links, screenshots, metadata, and no dev/placeholder leaks
```

To preview locally:

```sh
python3 -m http.server 8000
```

## Non-Negotiable Public Site Invariants

1. **PUBLIC REPOSITORY — Zero Private or Personal Data:**
   - Never commit personal family names, private schedules, real student recordings/bios, credentials, or internal notes.
   - All app screenshots (`screenshots/*.webp`) MUST come from **100% synthetic Tour/demo data** (e.g., Libretto's `Maya Lin` / `Lucas Chen`, synthetic Word Quest states).
2. **P1 Promise Audit (Strict Truthfulness):**
   - Every feature, platform availability, pricing, offline behavior, and privacy claim on `fansw.dev` MUST match the actual app specs (`SSATPrep/PROJECT.md`, `student-musician-manager/docs/PRODUCT_SPEC.md`, `APlusPractice/README.md`) and App Store / Google Play declarations.
   - Never promise deferred/backlog features (e.g., multi-student mode in Libretto v1, playable web apps, or unverified Family Sharing) as currently shipped.
   - Keep privacy policy pages (`*-privacy.html`) synchronized with each app's bundled privacy text, support retention policy (`support@fansw.dev`), and real store/backup behavior.
   - Keep store/trademark notices accurate and audience-neutral where Kids Category is avoided (no `"for kids"` / `"for children"` in Word Quest marketing copy).
3. **Visual & Accessibility Hygiene:**
   - Keep static HTML semantic, lightweight, responsive across phone/tablet/desktop, with accurate `alt` text and `width`/`height` on screenshots, zero external tracking/analytics scripts, and zero broken links.
   - Visually inspect updated pages at mobile and desktop widths (`read_file` on screenshots) before merging.
4. **Systematic GitHub Issues & shared guidance:** Track site updates, promise fixes, and policy sync work in GitHub Issues (`fanduhrun/fansw-site`), close only with verified `node scripts/check-site.mjs` output and commit links, and feed reusable lessons back into `fanduhrun/fansw-hub`.
5. **Family collaboration (`agy` / Copilot / Codex):** Work on feature branches, run `node scripts/check-site.mjs` before pushing, and open a PR for `main` (merging to `main` publishes live to `https://fansw.dev`).

## Central Knowledge Base & Shared Skills

Cross-project specs, portfolio status, privacy/store standards, and reusable `SKILL.md` skills (`github-issue-workflow`, `wiki-maintainer`, `visual-ux-and-ia-audit`, `family-app-privacy-and-accounts`) live in **`fanduhrun/fansw-hub`** (sibling checkout `../fansw-hub/wiki/index.md`).
