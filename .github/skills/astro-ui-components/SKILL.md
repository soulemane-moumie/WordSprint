---
name: astro-ui-components
description: Build and refine accessible, responsive UI components for WordSprint, following its Astro-first architecture, React island boundaries, and visual conventions.
---

## Architecture

- Keep static structure and presentation in Astro components under `src/components/`.
- Keep `src/pages/index.astro` thin; compose the page from components and `BaseLayout`.
- Use React only where client-side state or interaction is needed. Preserve the existing `client:visible` hydration boundary for interactive islands.
- Keep document-wide styles and layout rules in `src/layouts/BaseLayout.astro`. Use component-local `<style>` blocks for Astro components and CSS Modules for React components.

## Visual conventions

- Match the existing navy-and-gold palette: `#0d1b2a`, `#1a2640`, `#43516a`, `#c9a35a`, `#d4aa65`, and `#e8c87a`.
- Use Playfair Display with Georgia for display text and Inter with system UI fallbacks for interface text.
- Reuse the existing muted and light text colors, including `#8490a3`, `#c8cfe0`, and `#e2e8f0`.
- Preserve the visible focus treatment: `outline: 2px solid #d4aa65` with `outline-offset: 2px`.
- Follow the existing `420px` responsive breakpoint where appropriate; keep layouts usable on narrow screens.

## Accessible implementation

- Use semantic HTML elements and native form controls. Associate inputs with labels and use native constraints where they fit the behavior.
- Ensure interactive controls are keyboard accessible and have clear accessible names.
- Use ARIA only when native semantics do not provide the needed context.
- Preserve existing behavior unless the request explicitly calls for a change. Do not add persistence or unrelated interactions.

## Workflow

1. Inspect the nearest existing component and its call sites before making changes.
2. Make the smallest component-level change that satisfies the request, keeping types and props explicit where needed.
3. Keep styles scoped to the component and avoid adding global rules for local presentation.
4. Run `npm run build` to verify Astro compilation. The repository does not currently define test, lint, or formatting scripts.
