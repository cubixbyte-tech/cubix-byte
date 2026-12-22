# Contributing

## Route ownership

Route work belongs beside its App Router entry point:

- The homepage uses `src/app/page.tsx`, `src/app/data.ts` and `src/app/_components/`.
- Interior routes use `src/app/<route>/page.tsx`, `data.ts` and `_components/`.
- Give each page section its own component file in that route's `_components/` directory (for example, `delivery-timeline-section.tsx`). Do not collect multiple sections in a shared `sections.tsx`.
- Keep `page.tsx` focused on route metadata and composition. Import section components directly and render them in page order.
- Keep interactions with their own state or browser behavior in a route-local file, such as the contact consultation scheduler.
- Keep route-specific copy, content arrays and schema data with the route that owns them.
- Keep files scoped to one route when possible so route owners can work independently. Avoid editing another route or shared UI unless the change truly needs it.

This lets contributors work on different routes without editing a shared page or component file.

## Shared components

- `src/components/ui/` contains reusable interface primitives and visual examples.
- `src/components/site/` contains the shared header and footer.
- Reuse existing shared components. Add or change a shared primitive only when there is a clear cross-route use case.
- Changes to shared UI, site shell or global design tokens can affect every route; coordinate and validate those changes across the site.

## Components and rendering

- Use server components by default. Add `"use client"` only for state, effects, event handlers or browser APIs that need it.
- Keep components focused on one section or interaction. Extract smaller pieces when they are reused or materially simplify the section.
- Keep route-specific content separate from presentation when it is repeated, data-driven or substantial.

## Styling

Use Tailwind utilities for route and component styling. Reuse the named palette tokens and semantic typography utilities defined in `src/app/globals.css` rather than repeating colors or type scales. Put complex component-only styling in a colocated CSS Module. Keep global CSS limited to design tokens, resets, accessibility behavior and styles genuinely shared across routes.

Page-specific styles belong in the route's components. The styles in `src/app/globals.css` support shared tokens, resets, accessibility behavior and the site shell. Do not add page- or component-scoped rules there; preserve behavior and check responsive layouts when migrating a route.

## Content and forms

- Keep conversion copy plain, specific and honest about what the site does.
- Do not add fabricated personal identities, client results or testimonials.
- The project estimator and consultation scheduler only prepare email drafts. Do not describe a draft as a submitted lead, confirmed booking or sent calendar invite.

## Validation

Before handing off code changes, run:

```bash
npm run lint
npm run build
```

For UI changes, also verify the affected route at mobile and desktop widths.
