# ReactEdge Go

Build a Next.js website with reusable ReactEdge widgets and a set of engineering conventions your AI coding agent can follow.

The starter includes site-wide cookie consent and a working FAQ example. Its homepage uses the ReactEdge FAQ widget to explain ReactEdge Go. You can change every question and answer in a single JSON file while keeping the same layout, server rendering and interactive controls.

[Live florist demo](https://florist.reactedge.net/) · [Case study source](https://github.com/reactedge/florist-casestudy) · [Original prompts](https://github.com/reactedge/florist-casestudy/blob/main/starter-files/SETUP.md) · [Agent instructions](AGENTS.md)

## Run locally

Use Node.js 24 and pnpm 12.16.1. Run the application commands from `nextjs-frontend/`.

```bash
git clone https://github.com/reactedge/reactedge-go.git
cd reactedge-go/nextjs-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) and expand a question.

## Make your first change

Open the [homepage FAQ contract](nextjs-frontend/src/app/reactedge/contracts/categoryfaq/home.json). A contract is the data the site supplies to a widget. Replace the first entry in `data.faqs` with a question from your customers.

```json
{
  "question": "Can I collect my bouquet?",
  "answer": "Yes. Choose collection when you enquire and we’ll agree a time with you."
}
```

Save the file and check the homepage. To see how the feature fits together, follow the data through these files.

| File | Responsibility |
| --- | --- |
| [CategoryFaq.tsx](nextjs-frontend/src/app/reactedge/widgets/CategoryFaq.tsx) | Supplies the same contract to the server preview and interactive widget. |
| [WidgetHost.tsx](nextjs-frontend/src/app/reactedge/WidgetHost.tsx) | Mounts the interactive widget in the browser. |
| [page.tsx](nextjs-frontend/src/app/page.tsx) | Composes the page with HeroCard and CardContent and defines its metadata. |
| [faq.css](nextjs-frontend/src/styles/faq.css) | Styles the FAQ for this site. |

## Work with a coding agent

Open the repository root in your coding agent so it can read [AGENTS.md](AGENTS.md). The project skills cover Next.js architecture, design, semantic JSX, SEO, ReactEdge integration, continuous integration and [PM2 configuration](.agents/skills/pm2/SKILL.md).

Start with a business brief. For example, try this prompt.

> Build a homepage for an independent florist in Bristol. Lead with three seasonal bouquets, introduce the florist and show the delivery area beside the existing FAQ. Adapt the FAQ contract to answer five questions about ordering, collection and delivery. Follow the project skills in AGENTS.md.

## See the approach in practice

The [Poppy & Fern case study](https://github.com/reactedge/florist-casestudy) shows how a florist site uses four ReactEdge packages for navigation, selling points, FAQs and contact enquiries. Compare the [two original prompts](https://github.com/reactedge/florist-casestudy/blob/main/starter-files/SETUP.md) with the resulting implementation.

## Check and build

Set `SITE_URL` to your public origin before building so canonical and Open Graph URLs point to your site. For local configuration, copy [.env.example](nextjs-frontend/.env.example) to `.env.local`. The default origin is `http://localhost:3000`.

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
pnpm start
```

Check the initial HTML for the FAQ text, then verify that the questions open and close with both a keyboard and a pointer.

## Deploy with PM2

Before the first release, create `/var/www/<repository-name>/nextjs-frontend/.env` on the server. Use Node.js 24, pnpm and PM2 under the deployment account. The [publish workflow](.github/workflows/publish.yml) uses the GitHub repository name for the directory and excludes `.env*` from sync and deletion.

Set these values in that file using [.env.example](nextjs-frontend/.env.example) as a guide.

- `APP_NAME` is the unique PM2 process name. Start with a letter or digit and use letters, digits, dots, underscores or hyphens. Avoid numeric names and the reserved name `all`. For an existing site, match the current PM2 name. Renaming creates a separate process and leaves the old one running.
- `PORT` is the allocated decimal port from 1 through 65535, without leading zeros. Match the reverse proxy upstream.
- `SITE_URL` is the public origin used when building the site.

Run `node ecosystem.config.cjs` in the server frontend directory to validate the file. A missing file or invalid name or port stops the release before installation, build or restart. The ecosystem file reads both required values directly, ignoring inherited values. PM2 starts or restarts its single entry with refreshed settings in production mode and saves the process list.

## Cookie consent

The [root layout](nextjs-frontend/src/app/layout.tsx) includes `@reactedge/cookie-consent` once for every page. Keep it in place when generating a site. Visitors can accept or reject analytics and reopen **Cookie settings** to change their choice. The widget remembers either decision in local storage for 180 days by default.

Configure these public build settings in the server `.env` and rebuild after changes.

- Leave `NEXT_PUBLIC_GTM_ID` empty to disable analytics. A valid Google Tag Manager container loads only after acceptance. Keep optional analytics out of other scripts and review the tags in the container.
- Set `NEXT_PUBLIC_GTM_COOKIE` to a distinct storage key for sites sharing an origin. The default is `analytics-consent`. Change the key when the purposes change.
- Adapt the [starter privacy notice](nextjs-frontend/src/app/privacy/page.tsx) to your site and vendors or set `NEXT_PUBLIC_PRIVACY_POLICY_URL` to a root-relative path or HTTPS URL. Quote values containing a fragment, such as `"/privacy#cookies"`.

With active GTM, withdrawal reloads the document to stop running tags. Existing vendor cookies may remain. Check cookie cleanup and network traffic for the site's actual tags before launch.

### Regression checks

Run from `nextjs-frontend/`. The browser test uses a test build, starts a local server and intercepts external requests. Use a fresh production build for deployment.

```bash
pnpm exec playwright install chromium
NEXT_PUBLIC_GTM_ID=GTM-TEST123 NEXT_PUBLIC_GTM_COOKIE=test:choice NEXT_PUBLIC_PRIVACY_POLICY_URL="/privacy#cookies" pnpm run build
node --test test/*.mjs browser/consent.mjs
```

To use an installed Chrome instead, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable and skip the Chromium installation.
