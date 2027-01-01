---
name: nextjs-systems
description: Define Next.js application structure, stylesheet organisation, ReactEdge orchestration and boundaries between frontend and independent API services.
---

# Next.js application architecture

Treat Next.js as a presentation host for static content and an
orchestrator for ReactEdge widgets and external API services.

Use the open-source Café French Club project as the reference
implementation for application structure and service integration.

https://github.com/reactedge/cafe-french-club

## Envrionment Variables

- Follow [pm2](../pm2/SKILL.md) for `ecosystem.config.cjs`.
- Configure the Next.js listening port through `PORT`.
- Keep `NODE_ENV` fixed to `production` in the PM2 configuration.
- Keep application names and deployment-specific settings configurable.
- Document required environment variables in `.env.example`.
- Never commit credentials or environment-specific secrets.

## Responsibilities

- Keep page composition, metadata, routing and presentation in Next.js.
- Default to Server Components and static rendering where appropriate.
- Use the jsx-content skill for page and component composition.
- Use the reactedge skill for reusable frontend features.
- Keep business data separate from presentation.
- Keep application-specific configuration in the host.

## API services

Keep business logic, persistence, third-party API integrations and
credentials in independently deployable API services outside Next.js.

Inspect the Contact API and Vocabulary Trainer API in Café French Club
as reference implementations when introducing new services.

- Reuse existing API services where appropriate.
- Keep the frontend responsible for consuming public API contracts.
- Configure service endpoints through environment settings.
- Avoid introducing Next.js API routes, Server Actions for business
  operations or direct database access.
- Keep services independent of the consuming website.

## Stylesheet organisation

Keep site-owned CSS under `src/styles/`, a sibling of `src/app/`.
This includes CSS Modules and component styles.

- Import `@/styles/globals.css` from `src/app/layout.tsx`.
- Keep the Tailwind CSS path in `components.json` consistent.
- Import page-specific styles from the route that needs them.
- Group related stylesheets by feature or component.
- Preserve stylesheet order and relative CSS imports.
- Leave ReactEdge package assets in their managed locations.

When moving CSS, check imports, configuration, filesystem reads and
relative asset URLs. Verify affected routes in a browser.