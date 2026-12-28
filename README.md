# Portfolio

Personal portfolio of Karolina Średniawa, frontend developer. Available in English and Polish.

**Live site:** [karolinasredniawa.com](https://karolinasredniawa.com)

## Tech stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS and Sass
- Storybook for UI components
- Jest and Testing Library for units, Cypress for whole pages
- Docker
- GitHub Actions

## Getting started

Requires Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. The root address redirects to `/en` or `/pl`, depending on the browser language.

## Scripts

| Command          | What it does                              |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | Starts the development server             |
| `pnpm build`     | Builds the production version             |
| `pnpm test`      | Runs unit tests                           |
| `pnpm e2e`       | Runs Cypress tests against a running site |
| `pnpm lint`      | Runs ESLint                               |
| `pnpm typecheck` | Generates route types and runs `tsc`      |
| `pnpm format`    | Formats the code with Prettier            |
| `pnpm storybook` | Starts Storybook on port 6006             |

## End-to-end tests

Cypress needs its app once per computer and a running site:

```bash
pnpm exec cypress install
pnpm build && pnpm start
pnpm e2e
```

## Docker

```bash
docker build -t portfolio .
docker run --rm -p 3000:3000 portfolio
```

## Structure

- `src/app` – pages, all built in advance for `/en` and `/pl`
- `src/components` – one folder for each section, with its styles, stories and tests
- `src/i18n/dictionaries` – all texts; the Markdown version and share images use them too
- `src/styles/tokens.css` – colors of the light and dark theme

To add a project, describe it in `src/components/projects/project-data.ts`, `project-screens.ts` and both dictionaries. Its page, sitemap entry, share image and Markdown section are created from there.
