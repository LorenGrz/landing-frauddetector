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

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript, Tailwind CSS 3 (`tailwind.config.ts`,
  `postcss.config.js`). npm, Node 22 (as in `.github/workflows/deploy.yml`).
- `basePath` is `/landing-frauddetector` only under GitHub Actions (`next.config.js`, with `env: { GITHUB_ACTIONS }`);
  `lib/base.ts` exports the same prefix as `BASE` for every file under `public/`. Locally the site runs at `/`.

## Commands

- `npm run dev`: local server on http://localhost:3000.
- `npm run build`: static export to `out/` (the deploy workflow runs `npm ci` and this on every push to `master`).

## Design

Since 2026-12-22 the page follows the mold of the AnotadorTruco landing (`landing-anotadortruco`), at Loren's request
("como la de truco, así bien sencilla"), and shorter than that mold: hero, 3 steps, 4 features and the close.
No diagrams, stack, model metrics explained technically, FAQ, effects or moments.

- `app/page.tsx`: the whole page. Header (the app's icon, the name, "Probar la app"); hero (`data-enter`, the
  dashboard screenshot); `#como-funciona` "Una revisión en 3 pasos" (text only: there are just two screenshots);
  `#funciones` "Lo que trae Fraud Detector" (4 cards and the report screenshot); the close and the footer in one
  navy screen (`.ground-barra`), with "Probar la app", "Ver el código" and "Ver el portfolio".
- `app/globals.css`: the motion layer's tokens (`--bg`, `--ink`, `--action`, ...), `.wrap`, one-screen `.section`
  with `--h`/`--hm`, `.btn`. `tailwind.config.ts`: the app's palette (slate `#f1f5f9`, navy `#0f172a`, reds
  `#ef4444`/`#dc2626`) and its type, the system stack `'Segoe UI', system-ui` (no web font).
- `app/layout.tsx`: metadata, `motion.css` and the `ENTER` script; `components/KitMotion.tsx` loads `motion.js`
  after hydration. `public/assets/motion/` holds exact copies of the taste kit's motion layer (never edit them);
  nothing else of the kit is used.
- `components/Shot.tsx`: a real screenshot in a plain window frame.

Only the real app on the page: no HTML mocks of its UI, no numbers the code does not back. Facts come from the
FraudDetector repo: totals in `frontend/mock/manifest.json` and `estadisticas_rapidas.json` (8.819 clients,
173.242 transactions, 50 ATMs), the 351 suspicious clients in `frontend/mock/clientes_sospechosos.json`, the
2-of-3 rule and the reasons in `backend/endpoints/anomalias_clientes.py`, the search boxes in
`frontend/*.html`. The app's README metrics (~35% fewer false positives, 110-150 ms) are not backed by the code,
so the page does not use them. Screenshots, all captured with puppeteer-core from the live app
(https://lorengrz.github.io/FraudDetector/) on 2026-12-16:

- `public/dashboard.png`: hero, the dashboard (`index.html`) with the ML analysis done, 1440x900.
- `public/reportes.webp`: `#funciones`, the suspicious-clients report (`reportes.html`), 1100x820 at DPR 2.
- `public/share.jpg`: the share image, the dashboard at 1200x630.
- `public/favicon.svg`: the app's own icon (`frontend/favicon.svg`), also the logo in the header and the close.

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
