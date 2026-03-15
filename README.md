# Paginator — Web

Landing page, documentation, and interactive simulator for **api-paginate** (the [npm package](https://www.npmjs.com/package/api-paginate)). Built with Next.js and Tailwind CSS.

## What’s in this repo

- **Landing** — Marketing page and quick code example
- **Docs** — Full documentation: installation, usage, options, examples, API reference
- **Simulate** — Try pagination with ORM-style fixtures or your own CSV; configure route, `per_page`, total records, and see the JSON response and link URLs

## Prerequisites

- Node 18+
- The **api-paginate** package (local link or published): this app depends on it for the simulator

## Deploy to Vercel

1. Push this repo (the full repo with `web/` inside) to GitHub (e.g. `Michael-Builds/api-paginate`).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → Import your `api-paginate` repo.
3. Set **Root Directory** to `web` (click Edit, set to `web`).
4. Set **Install Command** to:
   ```bash
   cd .. && npm install && npm run build && cd web && npm install
   ```
   so the parent `api-paginate` package is built and the `file:..` dependency resolves.
5. Leave **Build Command** as `npm run build`, **Output Directory** as default.
6. Deploy. Your site will be at `https://api-paginate.vercel.app` (or the project name you choose).
7. The npm package’s **homepage** in `package.json` is set to `https://api-paginate.vercel.app` so the npm page links here.

## Pushing to GitHub

This repo should contain **only the web app**, not the main Paginator package. Always run git commands from inside the **web** directory:

```bash
cd web
git add .
git commit -m "Your message"
git push origin main
```

If you run `git push` from the parent (paginator) directory, you’ll push the main package repo instead. Keep the two repos separate: main package (api-paginate) = push from repo root; web app = push from `web/`.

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
