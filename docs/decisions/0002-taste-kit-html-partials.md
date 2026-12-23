# 0002. The page is the taste kit's markup, rendered as HTML partials

## Status

Superseded (2026-12-22): the page is now plain React and Tailwind in `app/page.tsx`, on the AnotadorTruco
landing's mold, and `content/` is gone. See AGENTS.md "Design".

## Date

2026-12-15

## Context

The landing was redesigned with the `design-taste-frontend` skill (taste). Taste builds a page from its kit:
`system.css`, `system.js`, `motion.js`, `layout.js` and the fragments, diagrams and moments under
`public/assets/`, loaded as plain files. Those scripts rework the DOM after load: the phone nav sheet, the hero's
entrance (word masks on the h1), the moment's word spans, the window fragment, the diagram drawings.

Written as JSX, that markup is hydrated by React. Hydration compares the server HTML with the client tree, and a
node the kit added or replaced before hydration makes React throw the server HTML away and render it again, which
loses the kit's work and its listeners. Tailwind's preflight and utilities also collide with the kit's own classes
(`.grid`, `.fill`, `.hidden`) and reset rules.

## Decision

The page's markup lives in `content/header.html`, `content/main.html` and `content/footer.html`, written with the
starter's markup and classes, and `content/page.css` holds the page CSS. `app/page.tsx` renders each part with
`dangerouslySetInnerHTML` on its `header`, `main` and `footer`, and `app/layout.tsx` links the kit's CSS and
scripts from `public/assets/` in the order `starter.html` gives. React treats each part as one opaque block, so
hydration never compares or replaces what the kit changes. `{{base}}` in the partials becomes the `basePath` at
build time (`lib/site.ts`). Tailwind, PostCSS and Autoprefixer were removed: the kit's `system.css` is the one
style system.

The partials are static files written by hand in the repo, never user input, so the raw HTML carries no
injection risk.

## Alternatives considered

- **JSX components with the kit loaded after hydration** (a client component that appends the kit's scripts in
  `useEffect`) — works, but the kit then starts after Next's bundle, the hero entrance misses its 700 ms window, and
  every attribute (`class`, `for`, SVG attributes, custom properties in `style`) has to be translated by hand from
  the kit's markup, which the taste checks and recipes are written against.
- **Keep Tailwind next to the kit** — its utilities share class names with the kit and its preflight resets the
  kit's base, so the page would depend on cascade order between two systems.

## Consequences

Editing copy or layout means editing the HTML partials, not TSX. The kit files under `public/assets/` stay exact
copies of the skill's (the taste gate checks it): never edit them; copy them again from the skill to update.
Revisit if the page grows interactive parts that need React state: those would go in their own client component
outside the partials.
