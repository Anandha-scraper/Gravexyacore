# GravexyaCore

GravexyaCore’s public website for software, design, and automation services. Built with Next.js 16 App Router, React 19, TypeScript, and CSS Modules.

## Features

- Responsive landing page and dedicated Services, How It Works, Portfolio, Journal, About, and Contact pages.
- Service details, client case studies, and article pages with preserved URLs and metadata.
- Fixed navigation with staggered hover animation and floating boxes after scrolling.
- Project filters, journal search and topic filters, and accessible empty states.
- Dedicated Let’s Connect project brief with service preselection, review, retry, and duplicate submission protection.
- Shaped shared footer, optimized project images, self-hosted typography, and reduced-motion support.

## Requirements

Node.js 20.9 or newer and npm. Use a supported Node.js LTS release.

## Local development

- `npm ci`
- `npm run dev`
- `npm run build` and `npm start` for a production preview
- `npm run lint`

The development and production servers default to port 3000. For another port, use `npm run dev -- -p 3107` or `npm start -- -p 3108`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Studio introduction and selected work |
| `/services`, `/services/[slug]` | Capabilities and service details |
| `/how-it-works` | Delivery stages and client involvement |
| `/portfolio`, `/portfolio/[slug]` | Project collection and case studies |
| `/blog`, `/blog/[slug]` | Searchable journal and articles |
| `/about` | Studio approach and principles |
| `/contact` | General inquiries and direct contact details |
| `/lets-connect` | Project inquiry with a review step |

## Structure

- `src/app`: page routes, detail templates, metadata, sitemap, and global defaults.
- `src/components/site`: shared footer. The shared navigation lives in `src/components/Header.tsx`.
- `src/components/ui`: small server-rendered presentation elements.
- `src/components/sections`: page sections, filter controls, and inquiry forms.
- `src/styles`: CSS Modules for site layouts, navigation, footer, filters, and forms.
- `src/data`: project, service, article, navigation, contact, and process content.
- `src/lib`: shared metadata and inquiry delivery helpers.
- `public`: retained brand and project assets.

## Inquiries

`/contact` handles general inquiries. `/lets-connect` collects a project brief with a review step. An optional `service` query parameter preselects a known service slug. Unknown values are ignored.

Both forms use Web3Forms. `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` can override the existing public form key. The key is a browser-side delivery identifier, not a private credential. Never put a private email-service credential in a public environment variable.

## Content and motion

Portfolio scope is supplied content. Unverified impact figures are omitted; the journal’s AI support architecture is labeled as an illustrative example. Replace screenshots and descriptions together when updating a project.

The UI uses native scrolling, CSS transitions, responsive images, self-hosted fonts through `next/font`, and reduced-motion support. Fonts are fetched during a clean build, not from visitors’ browsers.

## Validation

Run `npm run build`, `npm run lint`, and `git diff --check` before submitting a change. Check responsive layouts, navigation, filters, and the inquiry review flow in a browser. Use mocked responses for form checks to avoid sending test inquiries to the business inbox.

The redesign was checked across 360, 390, 768, 1024, and 1440 pixel widths. Local mobile Lighthouse runs for the landing, portfolio, and project inquiry pages scored 97–99 for performance and 100 for accessibility, best practices, and SEO. These are local lab results, not production field measurements.
