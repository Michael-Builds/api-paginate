# Paginator — Web

Landing page, documentation, and interactive simulator for **Paginator** (the [npm package](https://www.npmjs.com/package/paginator)). Built with Next.js and Tailwind CSS.

## What’s in this repo

- **Landing** — Marketing page and quick code example
- **Docs** — Full documentation: installation, usage, options, examples, API reference
- **Simulate** — Try pagination with ORM-style fixtures or your own CSV; configure route, `per_page`, total records, and see the JSON response and link URLs

## Prerequisites

- Node 18+
- The **paginator** package (local link or published): this app depends on it for the simulator

## Getting started

From the **web** directory:

```bash
# Install dependencies (includes paginator via file:.. when in monorepo)
npm install

# Run in development
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If you run the app from the monorepo root with `npm run web`, it will use port 3001.

## Simulator and fixtures

The **Simulate** page can load pre-generated fixture data (Mongoose, Prisma, Sequelize, etc.). Those fixtures are produced by the parent repo’s script and live in the parent’s `data/fixtures/` folder. If you’re developing the web app inside the full paginator monorepo, from the **repository root** run:

```bash
npm run fixtures   # generates fixture JSON files
npm run web        # starts this app on port 3001
```

Then open the simulator at `http://localhost:3001/simulate`. Without fixtures, you can still use the simulator by pasting CSV (header + rows).

## Scripts

| Command      | Description                |
|-------------|----------------------------|
| `npm run dev`   | Start Next.js dev server (port 3000) |
| `npm run build` | Production build            |
| `npm run start` | Run production server       |
| `npm run lint`  | Run ESLint                  |

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4
- React 19
- TypeScript

## License

MIT
