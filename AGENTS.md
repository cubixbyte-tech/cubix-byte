<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# CubixByte development contract

This repository uses the Jade & Mineral · Spatial Intelligence design system.
Read this file before changing code. Existing foundations are approved and must
be reused rather than recreated.

## Design rules

- Use the existing Jade & Mineral tokens in `src/app/globals.css`.
- Do not hardcode colors, spacing, typography, radii, shadows, or motion values
  when a token or utility exists.
- Use Manrope for display text, Inter for UI/body text, and IBM Plex Mono for
  technical labels.
- Preserve responsive behavior, visible keyboard focus, reduced-motion support,
  readable contrast, and no horizontal overflow.
- Never use the legacy blue/white CubixByte branding. Use assets from
  `public/brand/`.

## Required page architecture

Apply these rules to every new or updated page. Use `src/app/page.tsx` and
`src/components/pages/home/` as the reference implementation.

- Keep `src/app/**/page.tsx` thin. Limit it to route metadata, required App
  Router logic, the main landmark, and section components in reading order.
  Keep full section markup, content collections, and complex logic out of routes.
- Keep title, description, canonical URL where applicable, and social metadata
  at the route level. Preserve existing routing and indexing conventions.
- Render exactly one `<main id="main-content" tabIndex={-1}>` for the skip link.
  When the route renders it, use `<PageShell as="div">` inside it. When
  PageShell supplies the landmark, omit the outer main. PageShell owns the
  container and decorative artwork. Select its artwork variant by prop.
- PageShell renders exactly one full-width closing `PageCta` before SiteFooter.
  Pass `cta={pageCta}` from the route using content from `src/content/`, or
  omit the prop for the site default. Supply a title and primary action, plus
  optional eyebrow, description and secondary action. Actions use `label` and
  `href`. Keep the shared design and artwork in PageCta. Do not add a second
  closing CTA to a page, page section or SiteFooter.
- Put page-specific sections and helpers in `src/components/pages/<page>/`.
  Give each section a focused component named for its page and purpose, such
  as `home-hero.tsx`. Export sections through the page folder's `index.ts`.
  Use one H1 per page and a logical heading hierarchy within sections.
- Store page copy, lists, and structured data in `src/content/<page>.ts` or
  `src/content/<page>/`. Reuse existing shared data sources for common labels
  and URLs. Keep presentation and interactions in the section components.
- Before creating a component, search `src/components/ui/`,
  `src/components/shared/`, and `src/components/site/` for an equivalent.
  Reuse existing buttons, links, cards, forms, headings, layout primitives,
  navigation, and footer. Never duplicate PageShell or its artwork.
- Keep single-page components local. Promote a generic component to shared
  only after multiple pages use it. Do not add generic section wrappers
  solely to reduce file count.
- Do not add dependencies, routes, global styles, or architectural abstractions
  without explicit approval.

## Ownership and collaboration

- Work on a dedicated feature branch, never directly on `main`.
- Keep each branch scoped to one page or clearly assigned area.
- Avoid editing shared foundation files unless the task explicitly includes them.
- Do not overwrite another contributor's work; inspect the current branch first.
- Make one consolidated commit after validation and open a pull request.
- Do not merge a pull request without review approval.

## Required validation

Before reporting completion, run:

```text
npm run lint
npx tsc --noEmit
npm run build
git diff --check
```

Also verify the assigned work at 320, 375, 768, 1024, 1440, and 1920px:

- no horizontal overflow;
- keyboard focus and Escape behavior work;
- skip-link and landmark structure remain correct;
- reduced-motion behavior is preserved;
- metadata and route status are correct;
- no browser console, hydration, or runtime errors are introduced.

## Pull request report

Every pull request must state the assigned scope, changed files, validation
results, screenshots for meaningful visual changes, and any checks that could
not be performed. Do not claim a visual or accessibility check that was not
actually run.
