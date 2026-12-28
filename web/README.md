# Paginator - Web

Landing page, documentation, and interactive simulator for **api-paginate** (the [npm package](https://www.npmjs.com/package/api-paginate)). Built with Next.js and Tailwind CSS.

## What’s in this folder

- **Landing** - Marketing page and quick code example
- **Docs** - Full documentation: installation, usage, options, examples, API reference
- **Simulate** - Try pagination with ORM-style fixtures or your own CSV; configure route, `per_page`, total records, and see the JSON response and link URLs

## Prerequisites

- Node 22+ and pnpm
- The app uses the **api-paginate** code from the root of this repo, not the published version.

## Deploy to Vercel

1. Import the `api-paginate` repo in Vercel.
2. Set **Root Directory** to `web`. The install and build commands come from `vercel.json`.

## Getting started

From the repository root:

```bash
pnpm install
pnpm web
```

Open [http://localhost:3001](http://localhost:3001).

## Simulator and fixtures

The **Simulate** page can load pre-generated fixture data (Mongoose, Prisma, Sequelize, etc.). Those fixtures are produced by a script in the root of this repo. The site reads its own copy in `public/fixtures/`. To generate them again in `data/fixtures/`, run this from the **repository root**, then copy the files across:

```bash
pnpm fixtures   # generates fixture JSON files
pnpm web        # starts this app on port 3001
```

Then open the simulator at `http://localhost:3001/simulate`. Without fixtures, you can still use the simulator by pasting CSV (header + rows).

## Scripts

| Command      | Description                          |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Start Next.js dev server (port 3000) |
| `pnpm build` | Production build                     |
| `pnpm start` | Run production server                |
| `pnpm lint`  | Run ESLint                           |

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4
- React 19
- TypeScript

## License

MIT
