# AGENTS.md

Single source of truth for humans and AI agents (Codex, Cursor, Claude, others) working on **landing-frauddetector**. If this file and the code disagree, the code wins - fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

## Purpose

Sitio estático de portfolio para [FraudDetector](https://github.com/LorenGrz/FraudDetector) — sistema de detección de fraude bancario con consenso de 3 modelos de ML no supervisado.

## Stack

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript. npm, Node 22 (as in `.github/workflows/deploy.yml`).
- No Tailwind: the style system is the taste kit (`public/assets/`), see "Design" below and ADR 0002.
- `basePath` is `/landing-frauddetector` only under GitHub Actions (`next.config.js` and `lib/site.ts`); locally the site runs at `/`.

## Commands

- `npm run dev`: local server on http://localhost:3000.
- `npm run build`: static export to `out/` (the deploy workflow runs `npm ci` and this on every push to `master`).

## Design

Redesigned with the `design-taste-frontend` skill (taste 2.5.1), kind `software`. Where things are:

- `content/header.html`, `content/main.html`, `content/footer.html`: the page's markup, rendered by `app/page.tsx` as
  opaque blocks (`dangerouslySetInnerHTML`, ADR 0002). `{{base}}` in them becomes the `basePath`. Copy and layout
  changes go here, not in TSX.
- `content/page.css`: the page's own CSS (inlined in `<head>` by `app/layout.tsx`).
- `app/layout.tsx`: the head in the starter's order: Geist, the kit stylesheets, the brand tokens (`:root`), the
  hero entrance script, then the kit scripts at the end of body.
- `public/assets/`: exact copies of the kit's files (never edit them; recopy from the skill to update) plus
  `icons/` (fetched with `icons.mjs scan`, credits in `icons-credits.json`).

The deal: hero `collage` (the real report screenshot, gradient-mesh effect behind it), nav `nav-mega`,
sections `#dashboard` (band ground, the real screenshot), `#consenso` (lanes diagram of the 2-of-3 rule),
`#etiquetas` (the word-highlight moment), `#stack` (dark band, hub diagram of the real stack), `#preguntas` (dots
ground, FAQ), close `close-word` with `footer-dark`. Brand: the shield_person logo in `#ef4444`, ground `#f1f5f9`, ink `#0f172a`, Geist, sharp radius,
pill buttons. Never violet in the page's own design. Voice: technical-dry, rioplatense Spanish (vos). Facts only from
the FraudDetector project: no invented metrics, customers or quotes.

Only the real app on the page: no HTML mocks of its UI (the taste kit's `data-ui` fragments), no numbers the code does
not back. The app's README metrics (~4.500 clients, ~100.000 transactions, ~35% fewer false positives, 110-150 ms)
disagree with its code and its live API, so the page uses the code's numbers (8.819 clients, 173.242 transactions in
`backend/data`, same as `/estadisticas` live). Screenshots, all captured with puppeteer-core from the live app
(https://lorengrz.github.io/FraudDetector/) on 2026-12-16:

- `public/reportes.webp`: hero, the suspicious-clients report (`reportes.html`), 1100x820 at DPR 2.
- `public/dashboard.png`: `#dashboard` and the nav menu card, the dashboard (`index.html`) with the ML analysis done,
  1440x900.
- `public/share.jpg`: the share image, the dashboard at 1200x630.

### Rerun the taste gate

`<skill>` is the `design-taste-frontend` skill folder. Node 22. `.taste-skill/` (gate state, Chrome profiles,
waivers) and `shots/` are local and git-ignored.

```bash
npm run build
node <skill>/scripts/gate.mjs --start out/index.html --root out --kind software --category "detección de fraude bancario" --primary "Probar la app"   # once, arms the gate
npm run build && node <skill>/scripts/gate.mjs out/index.html                                  # each round, until GATE: PASS
```

The other checks, on the built export: `copy-lint.mjs out/index.html --kind software`,
`consistency.mjs out/index.html --root out ...`, `assets/layout/check.mjs --url out/index.html --root out ...`,
`shoot.mjs`, `perf.mjs` (flags in the skill's SKILL.md, section 4 step 6). A false FAIL goes to
`.taste-skill/waivers.json` with its reason.

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| No consistent branch naming convention observed | this section | nothing (convention only) |
| Direct commits to `master` observed (1 of last 2 commits, no PR/merge-commit flow for most of them) | this section | nothing (convention only) |
| ~50% of the last 2 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.
