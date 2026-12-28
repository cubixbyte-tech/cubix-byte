# CubixByte

The CubixByte marketing website is built with Next.js App Router, React, TypeScript, Tailwind CSS and Lucide icons. It presents CubixByte's software services, delivery process, product work and consultation path for growing businesses.

## Getting started

Install the project dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create and type-check the production build |
| `npm run start` | Serve a previously built production app |

## Routes

| Route | Content |
| --- | --- |
| `/` | Services overview, delivery lifecycle, NexusOps preview, Blueprint Sprint, estimator and FAQs |
| `/services` | Service offerings, outcomes, deliverables and use cases |
| `/showcase` | NexusOps walkthrough and clearly labeled upcoming case studies |
| `/process` | Discovery, planning, delivery, communication and growth support |
| `/about` | Mission, engineering standards, values, founding team profiles and location |
| `/contact` | Consultation information, preferred-time request and project brief |

## Project structure

```text
src/
  app/
    page.tsx              # Homepage composition
    data.ts               # Homepage content
    _components/          # Homepage sections and estimator
    services/
      _components/        # One file per services-page section
      data.ts             # Service content and structured data
      page.tsx            # Metadata and ordered section composition
    showcase/             # Route page, data and individual section files
    process/              # Route page, data and individual section files
    about/                # Route page, data and individual section files
    contact/              # Route page, data, sections and scheduler
    globals.css           # Tailwind import, shared design tokens, resets and shell styles
  components/
    site/                 # Shared header and footer
    ui/                   # Shared UI primitives
      *.module.css        # Scoped styles for complex shared UI
    hero-infrastructure-illustration.module.css
public/                   # Brand logo, app icons and illustrations
```

Every route's `page.tsx` owns its metadata and composes that page's sections in display order. Each substantial section lives in its own file under the route's `_components/` directory. Route-specific content and schemas stay beside the route in `data.ts`; stateful interactions stay route-local as well.

Keep components in `src/components/` limited to UI with a clear cross-route use case. Coordinate changes to shared components because they can affect every page. See [CONTRIBUTING.md](CONTRIBUTING.md) for the team workflow and ownership conventions.

## Styling

Use Tailwind utilities for route and component styling. Keep complex component-only visuals in a colocated CSS Module, such as the dashboard and hero illustration. `src/app/globals.css` defines the Tailwind theme tokens and shared semantic typography utilities (`type-display`, `type-section-title`, `type-body`, and related classes), plus resets, accessibility behavior and site-shell styles. Prefer named palette and typography tokens over repeated literal values; do not add component-specific selectors to the global stylesheet.

## Enquiry handling

The project estimator and consultation scheduler validate their inputs in the browser and prepare an email addressed to `cubixbyte@gmail.com`. They do not send or store enquiries on a server. Visitors must send the prepared email themselves. A selected consultation time is a preference, not a confirmed booking; the team confirms availability and sends any calendar invitation by reply.

## SEO and brand assets

Route metadata is defined with each route. Organization and service structured data are rendered in the app, while `src/app/sitemap.ts` and `src/app/robots.ts` generate the sitemap and robots response. The supplied logo is `public/cubixbyte-logo.png`; the favicon, app icons and Apple touch icon are derived from it.

## Validation

Run the lint and production build before handing off changes:

```bash
npm run lint
npm run build
```

For layout or interaction changes, verify the affected route at mobile and desktop widths.

## Git Practice

I am practicing Git and GitHub Desktop.
I have created my own branch from development.
This is my first practice commit.
