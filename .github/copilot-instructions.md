# Copilot Instructions

## Architecture

This is a small Astro 6 application for a daily writing word tracker. It uses React 19 only for the interactive word-count form; the rest of the page is rendered with Astro components.

- `src/pages/index.astro` is the single page route.
- `src/layouts/BaseLayout.astro` owns the document shell, global reset/theme styles, header placement, and main-content layout.
- `src/components/Header.astro` and `src/components/PenNib.astro` render the static header and SVG nib.
- `src/components/WordCountInput.tsx` is the interactive React island. It is mounted with `client:visible` from `index.astro`.
- `src/components/WordCountInput.module.css` styles the React island through CSS Modules.
- `public/` contains static assets served at root paths such as `/favicon.svg`.
- `dist/` is generated build output and is ignored by Git.

The React integration is enabled in `astro.config.mjs`. TypeScript uses Astro's strict preset and React's JSX transform (`astro/tsconfigs/strict`).

Keep the page route thin: compose `BaseLayout.astro` and page components in `src/pages/index.astro`. Use an Astro component for static markup and page structure. Mount React only where client-side state or interaction is needed.

## Conventions

- Preserve the existing hydration boundary: the word-count form should remain a React island with `client:visible`, not a fully client-rendered page.
- Public assets should be referenced with root-relative URLs, as the layout does for `/favicon.svg` and `/favicon.ico`.
- The form currently stores only its draft in React state. Submission prevents the browser submit, logs the numeric value, and resets the input; do not add persistence or unrelated behavior unless requested.
- Inputs use HTML constraints where practical (`type="number"`, `min="0"`, `step="1"`, `required`) and the current CSS includes a responsive single-column layout below 420px.
 - Existing React event handling uses `FormEvent<HTMLFormElement>` for form submissions and inferred event parameter types for input changes.

## Setup and commands

Use Node.js 22.12 or newer. Install dependencies from the repository root with `npm install` (or `npm ci` for a lockfile-exact install).

- Development server: `npm run dev` (Astro defaults to `http://localhost:4321`)
- Production build: `npm run build` (output: `dist/`)
- Preview a production build: `npm run preview`
- Astro CLI: `npm run astro -- <arguments>`

There are currently no test, lint, or formatting scripts in `package.json`, and no test runner configuration in the repository. A full verification step is therefore `npm run build`; do not assume a test command exists. If test tooling is added, expose focused single-test invocation through a package script instead of introducing ad hoc commands.

## Styling

- Style React components with colocated CSS Modules, for example `src/components/WordCountInput.module.css`.
- Use component-local `<style>` blocks in `.astro` components. The only global style block is `BaseLayout.astro`.
- Put document-wide reset, body, and `main` layout rules in `BaseLayout.astro` using `<style is:global>`.
- Preserve the existing focus treatment: `outline: 2px solid #d4aa65` with `outline-offset: 2px`.
- The responsive breakpoint is `420px`; at that width, the word-count form changes from a horizontal input/button row to a vertical column.

## Design tokens

The project uses literal CSS colors and font stacks rather than a centralized token system. Reuse these existing values when extending the interface:

| Purpose | Values |
| --- | --- |
| Deep navy / page background | `#0d1b2a` |
| Header / panel blues | `#1a2640`, `#43516a` |
| Light text | `#e2e8f0`, `#e8e8f0`, `#c8cfe0` |
| Muted text | `#8490a3` |
| Gold accents | `#c9a35a`, `#d4aa65`, `#e8c87a` |
| Display font | `Playfair Display`, Georgia, serif |
| Interface font | `Inter`, system UI fallbacks |

The header imports Playfair Display from Google Fonts. Keep the gold/navy and serif/sans-serif pairings consistent with `Header.astro`, `BaseLayout.astro`, and `WordCountInput.module.css`.

## TypeScript

- `tsconfig.json` extends `astro/tsconfigs/strict` and configures the React 17+ JSX transform with `jsxImportSource: "react"`.
- Astro frontmatter uses TypeScript interfaces for component props, for example `interface Props` in `BaseLayout.astro`.
- React components use explicit types for interactive event boundaries, such as `FormEvent<HTMLFormElement>`, and can rely on inferred types for local callbacks and state where the type is clear.
- React state for the word-count input is held as a string because it is directly bound to the text field; convert it with `Number(wordCount)` at the submission boundary.
