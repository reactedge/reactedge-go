# Application architecture

# General instructions

Use the skills below to complete your tasks. Follow their established
conventions and architectural decisions.

If you identify an improvement that conflicts with these instructions,
document it in `issues.md` at the project root, explaining the proposed
change and its benefits. Create the file if it does not exist and append
new suggestions without overwriting existing entries.

Continue with the current task following the existing instructions.

## Next.js systems

Use [nextjs-systems](.agents/skills/nextjs-systems/SKILL.md) for
new Next.js application initialisation, application architecture, stylesheet organisation,
configuration and API service boundaries.

## Design

Use [design](.agents/skills/design/SKILL.md) for layout, brand identity,
colour palette, typography and reusable visual components, including
CardContent and HeroCard.

## SEO

Use [seo](.agents/skills/seo/SKILL.md) for page metadata, semantic HTML,
accessibility and navigation for people, search engines and AI agents.

## JSX content

Use [jsx-content](.agents/skills/jsx-content/SKILL.md) when building
or refactoring Next.js page content and components.

## ReactEdge

Use [reactedge](.agents/skills/reactedge/SKILL.md) for ReactEdge
widget integration. Never edit published widget code directly.
ReactEdge owns widget behaviour, package builds and SSR components.

## CI

Use [ci](.agents/skills/CI/SKILL.md) for continuous integration
and deployment configuration.

## PM2

Use [pm2](.agents/skills/pm2/SKILL.md) for the production process and
environment variables defined in `nextjs-frontend/ecosystem.config.cjs`.
