# CubixByte Team Development Guide

This is the simple guide for every developer and AI coding agent working on CubixByte.

Read this file and the root `AGENTS.md` before writing code.

## The simple rule

Build one assigned page at a time, reuse what already exists, and do not change shared foundations without approval.

## Project map

```
src/app/                 Routes and page entry files
src/components/ui/       Small reusable UI pieces
src/components/shared/   Shared page systems such as PageShell
src/components/site/     Header, mega menu, footer, and site-wide UI
src/config/              Navigation and site configuration
src/lib/                 Utilities
public/brand/            Approved CubixByte logo assets
public/artwork/          Approved artwork assets
docs/                    Project and content guidance
```

## How routing works

This is a Next.js App Router project. A folder inside `src/app` becomes a URL.

Examples:

- `src/app/page.tsx` → `/`
- `src/app/services/page.tsx` → `/services`
- `src/app/services/[slug]/page.tsx` → `/services/<slug>`
- `src/app/industries/[slug]/page.tsx` → `/industries/<slug>`
- `src/app/solutions/[slug]/page.tsx` → `/solutions/<slug>`

Do not create a route just because it sounds useful. Check `src/config/navigation.ts`,
the approved inventory, and existing routes first.

Every important route needs page metadata: title, description, and the correct
canonical/SEO behavior. Draft or unfinished pages must not accidentally become
indexable.

## How pages are built

Keep route files thin. A route page should contain metadata and an ordered list
of section components.

Good:

```tsx
export const metadata = { title: "...", description: "..." };

export default function ServicePage() {
  return (
    <PageShell>
      <ServiceHero />
      <ProblemSection />
      <CapabilitySection />
      <ProcessSection />
      <RelatedWorkSection />
      <FinalCta />
    </PageShell>
  );
}
```

Do not put a whole page's large markup, data, and logic inside `page.tsx`.

Page-specific sections belong beside the page:

```
src/components/pages/home/
src/components/pages/services/
src/components/pages/industries/
src/components/pages/solutions/
```

Use one file per meaningful section. Keep section data separate from JSX when
that makes the content easier to review.

## Reuse rules

Before creating a component, search the repository.

Reuse:

- `SiteHeader`
- `MegaMenu`
- `SiteFooter`
- `PageShell`
- `SiteContainer`
- `Button` and `ButtonLink`
- `Eyebrow`
- Existing typography and token utilities

Create a new component only when:

1. An existing component cannot do the job cleanly.
2. The new component has one clear responsibility.
3. It is page-specific or genuinely reusable.
4. It does not duplicate an existing button, card, container, heading, form,
   artwork layer, or layout primitive.

Do not make a component shared just to reduce the number of files.

## Artwork rules

PageShell owns the signature artwork flow. A page may choose an approved
artwork variant or slot, but it must not duplicate artwork markup or invent new
artwork CSS.

Use the approved light Jade & Mineral treatment. Keep artwork decorative,
accessible, subtle, and behind content. Never stretch one raster image to fill
the whole page. Preserve aspect ratio and respect mobile and reduced-motion
behavior.

## Design rules

Use the Jade & Mineral tokens from `src/app/globals.css`.

- Manrope: display headings
- Inter: body and UI
- IBM Plex Mono: technical labels
- Ivory, Mineral, Forest, Deep Forest, Jade, Deep Jade, and Slate tokens

Do not hardcode colors, spacing, radii, shadows, or motion values when a token
already exists. Do not use the old blue/white CubixByte branding.

## Content rules

Write original, specific, premium content. Do not copy competitors or reuse
generic agency filler. Never invent clients, metrics, testimonials, locations,
awards, certifications, partnerships, or outcomes. If a fact is missing, mark
it as a content dependency and ask for verification.

Use the content and research documents in `docs/` as the source of truth.

## Branch workflow

1. Start from the latest `development` branch.
2. Create one focused branch, for example `feat/services-overview`.
3. Work only on the assigned scope.
4. Do not edit another member's page or shared foundation without agreement.
5. Run all checks.
6. Make one consolidated commit.
7. Open a PR into `development`.
8. After review and verification, the project manager opens or approves the PR
   from `development` into `main`.

Never push unfinished work directly to `main`.

## Required checks before a PR

```bash
npm run lint
npx tsc --noEmit
npm run build
git diff --check
```

Also test the assigned page at 320, 375, 768, 1024, 1440, and 1920px.

Confirm:

- No horizontal overflow
- One H1 and correct heading order
- Keyboard focus and skip link work
- Buttons and links have visible focus states
- Reduced motion works
- Contrast remains readable
- Metadata and internal links are correct
- No console, hydration, or runtime errors
- Existing header, footer, navigation, and artwork still work

## PR report

Every PR description must include:

- Assigned route and scope
- Changed files
- Components reused
- Components created and why
- Content sources or pending content dependencies
- Validation results
- Screenshot evidence
- Known limitations

If a check was not run, say so. Never claim a check passed without running it.

## Before asking for help

Search the repository, read `AGENTS.md`, inspect existing components, and check the
approved blueprint first. Ask a focused question with the file, route, and blocker
when something is genuinely unclear.
