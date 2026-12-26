# Services development

## Catalogue and routing

The approved catalogue contains 25 offerings in seven categories and 25 unique
detail URLs. Every offering has its own slug, metadata and experience. The
former engineering-teams route permanently redirects to dedicated-development-teams;
digital-marketing remains valid and search-engine-optimization is independent.

- `src/content/services/registry.ts` owns category IDs, display labels, slugs,
  navigation URLs, unique route titles and publication state. Navigation,
  static route discovery and sitemap consume this lightweight catalogue.
- `src/content/services/overview.ts` owns the Services overview's copy and
  links; its sections stay in `src/components/pages/services/`.
- `src/content/services/details/<slug>.ts` owns each service's content. The
  typed `details/index.ts` resolves the catalogue to content and metadata;
  every registered route must have a content file.
- `src/app/services/page.tsx` and `src/app/services/[slug]/page.tsx` remain
  thin Next.js routes. Preserve the existing Suspense boundary, Cache
  Components, and static navigation configuration. Do not add individual
  App Router files for catalogue slugs.

## Developing a service experience

1. Read AGENTS.md and the service's existing content. Research the buyer's
   questions, requirements, trade-offs and relevant technologies using
   reliable sources. Verify any company-specific claims with CubixByte.
2. Keep the same responsive shell, Jade & Mineral tokens, branding,
   typography and shared UI. Make the sections, visuals, examples and
   content specific to the individual service, not a copy of the homepage or
   a different service.
3. Build bespoke sections in
   `src/components/pages/service-detail/<slug>/` and compose them in a
   focused page component. Register that composition in `service-detail-page.tsx`.
   Custom Software Development is the existing example. Keep its approved
   composition intact when developing other services.
4. Add service-specific hero artwork under `public/services/<slug>/` and
   supply the image, alt text, copy, and metadata in the service content.
   Treat any diagrams or mockups as illustrative, not client work.
5. Reuse the hero, FAQ and other genuinely applicable modules where they fit.
   Do not add custom-service-only cases to the generic renderer. The plain
   narrative and the AI/Cyber data-driven pilot layouts are transitional,
   not mandatory templates.
6. PageShell owns the artwork, main landmark and closing CTA. Do not duplicate
   those. Use valid related links and real anchor targets. Contact CTAs
   point to the existing `/contact` route.

## New Business Operations & IT Support offerings

- Business Communication & VoIP Solutions
- Google Workspace Setup & Management
- Customer Support Outsourcing
- IT & Technical Support

The initial copy is intentionally guarded. Before publishing, verify provider
availability and supported regions, commercial agreements, staffing, channels,
coverage hours, escalation and service levels. Do not imply provider
partnerships, guaranteed response times, 24/7 staffing, or regulatory
certifications without evidence.

## Review and launch

All service detail routes and the overview remain noindex during development.
No service appears in the sitemap until its publication state is intentionally
changed after approval. The homepage preview remains the existing six selected
categories; the full seven-category catalogue is accessible in the Services
overview, navigation and footer. Do not modify unrelated page designs.

Use one focused feature branch, validate lint, TypeScript, production build,
route status, links/anchors, metadata, browser widths and accessibility, and open
a PR into `development`. Do not merge into `main` or enable indexing as part
of an unfinished service experience.
