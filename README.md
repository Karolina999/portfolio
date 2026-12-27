# Portfolio

Personal portfolio of Karolina Średniawa, frontend developer. Available in English and Polish.

## Tech stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS and Sass
- Storybook for UI components
- Jest and Testing Library
- GitHub Actions

## Getting started

Requires Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. The root address redirects to `/en` or `/pl`, depending on the browser language.

## Scripts

| Command          | What it does                         |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Starts the development server        |
| `pnpm build`     | Builds the production version        |
| `pnpm test`      | Runs unit tests                      |
| `pnpm lint`      | Runs ESLint                          |
| `pnpm typecheck` | Generates route types and runs `tsc` |
| `pnpm format`    | Formats the code with Prettier       |
| `pnpm storybook` | Starts Storybook on port 6006        |
