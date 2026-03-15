# Paginator

Laravel-style in-memory pagination for arrays. Use it in your return when sending data to users—in controllers, API routes, and try/catch blocks. Works with any array, regardless of ORM or database.

### Features

- **Framework-agnostic** — Use with Express, Next.js, Fastify, or plain Node
- **ORM-agnostic** — Works with Mongoose, Prisma, Sequelize, raw SQL, or plain arrays
- **Laravel-style output** — `data`, `meta`, and `links` shaped like Laravel's paginator
- **Configure once** — Set `baseUrl` at startup; use only `route` in return statements
- **Client & server** — Works in Node and browsers (auto-detects `window.location.origin`)
- **TypeScript** — Types included
- **Small** — No database queries, no heavy dependencies

## Try it in the browser

```bash
npm run fixtures   # generate fixture data (required for simulate)
npm run web       # start Next.js on http://localhost:3001
```

Open http://localhost:3001 — landing, docs, and simulator. In the simulator, choose an ORM fixture, set total records, configure route and `per_page`, then paginate. Or paste your own CSV. Links update in the response and you can share the URL.

## Development

From the project root:

```bash
# Install dependencies
npm install

# Build the paginator package
npm run build

# Run tests
npm test
```

To run the web app (landing, docs, simulator):

```bash
# 1. Generate fixture data (required for simulate)
npm run fixtures

# 2. Start the web app on http://localhost:3001
npm run web
```

## Installation

```bash
npm install paginator
```

The package supports both **CommonJS** (`require`) and **ESM** (`import`). Use `require('paginator')` in Node CommonJS and `import { ... } from 'paginator'` in ESM or TypeScript.

## Usage

### 1. Configure once at startup

```javascript
// CommonJS
const { configure } = require('paginator');

// ESM / TypeScript
import { configure } from 'paginator';

configure({ baseUrl: process.env.API_BASE_URL || 'https://myserver.com' });
```

### 2. Use in your return—only route, never baseUrl

```javascript
// CommonJS
const { paginate, paginateFromRequest } = require('paginator');

// ESM / TypeScript
import { paginate, paginateFromRequest } from 'paginator';

// paginate:
return res.json(paginate(docs, { route: '/users', current_page: 1, per_page: 20 }));

// paginateFromRequest (page from req.query):
return res.json(paginateFromRequest(req, users, { route: '/users', per_page: 15 }));
```

### Express example

Both CommonJS and ESM are supported:

```javascript
// CommonJS
const { paginateFromRequest, configure } = require('paginator');

// ESM / TypeScript
import { paginateFromRequest, configure } from 'paginator';

configure({ baseUrl: process.env.API_BASE_URL });

app.get('/users', async (req, res) => {
  try {
    const users = await User.find().lean();
    res.json(paginateFromRequest(req, users, { route: '/users', per_page: 15 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
```


Base URL is read from config—never pass it in return statements. In the browser, `route` uses `window.location.origin` if you skip `configure`.

### When to use `paginate` vs `paginateFromRequest`

| Use | When |
|-----|------|
| `paginate` | You have the page number (e.g. from `req.query`, search params, or state) |
| `paginateFromRequest` | Express/Node backend: it reads `page` from `req.query` and builds `baseUrl` from `req` automatically |

### Next.js App Router example

```javascript
// app/api/users/route.js
import { paginate } from 'paginator';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const users = await User.find().lean();
  const result = paginate(users, {
    current_page: parseInt(searchParams.get('page') || '1'),
    per_page: 15,
    route: '/api/users',
  });
  return Response.json(result);
}
```

### Error handling

Paginator throws `PaginatorError` when validation fails (invalid data, unsafe `pageParam`, etc.):

```javascript
// CommonJS: const { paginate, PaginatorError } = require('paginator');
// ESM / TypeScript:
import { paginate, PaginatorError } from 'paginator';

try {
  return res.json(paginate(docs, { route: '/users', per_page: 20 }));
} catch (err) {
  if (err instanceof PaginatorError) {
    return res.status(400).json({ error: err.message });
  }
  throw err;
}
```

## Options

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `current_page` | number | 1 | Current page (1-based) |
| `per_page` | number | 15 | Items per page |
| `route` | string | - | Route for links (e.g. `/api/users`); combined with configured baseUrl or auto-detected origin |
| `baseUrl` | string | - | Override: full base URL (e.g. `https://api.example.com/users`); use route + configure instead |
| `path` | string | - | Deprecated alias for route |
| `pageParam` | string | 'page' | Query param name for page links (alphanumeric + underscore only; safe against injection) |

### Config (`configure()`)

| Parameter | Description |
|-----------|-------------|
| `baseUrl` | Application origin (e.g. `https://api.example.com`) |
| `per_page` | Default items per page |
| `pageParam` | Default query param name |
| `route` | Default route when omitted in `paginate()` |

## Response shape

```json
{
  "data": [{ "id": 1, "name": "Alice" }],
  "meta": {
    "current_page": 2,
    "per_page": 15,
    "total": 150,
    "total_pages": 10,
    "has_next": true,
    "has_prev": true,
    "from": 16,
    "to": 30
  },
  "links": {
    "first": "https://api.example.com/users?page=1",
    "prev": "https://api.example.com/users?page=1",
    "next": "https://api.example.com/users?page=3",
    "last": "https://api.example.com/users?page=10"
  }
}
```

- **`data`** — Slice of items for the current page
- **`meta`** — Pagination metadata; `from` and `to` are 1-based (e.g. "items 16–30 of 47")
- **`links`** — `first`, `prev`, `next`, `last` URLs; `null` when not applicable (e.g. `prev` on page 1)

---

## Pagination Algorithm

This section describes the exact algorithm used for in-memory pagination. The implementation follows Laravel’s style and is deterministic and predictable.

### Overview

The algorithm takes a plain array and returns a subset (the current page) plus metadata and optional navigation links. All indexing is **1-based** for pages but **0-based** internally for array slicing.

### Step-by-step

#### 1. Input normalization

| Input | Rule | Example |
|-------|------|---------|
| `current_page` | `Math.max(1, current_page ?? 1)` | `0`, `-1` → `1` |
| `per_page` | `Math.max(1, per_page ?? 15)` | `0`, `-5` → `1` |

Invalid values are clamped to at least 1 so every call yields a valid page.

#### 2. Derived values

```
total        = data.length
totalPages   = total === 0 ? 1 : Math.ceil(total / per_page)
currentPage  = Math.min(page, totalPages)
```

- `totalPages` is 1 when there are no items (empty result, not zero pages).
- `currentPage` is clamped so requesting page 99 with 10 total pages returns page 10 instead of an empty slice.

#### 3. Slice indices (0-based)

```
start = (currentPage - 1) * per_page
end   = start + per_page
pageData = data.slice(start, end)
```

`Array.prototype.slice(start, end)` is used, so the range is `[start, end)` (end is exclusive).

**Example:** `total = 47`, `per_page = 10`, `current_page = 3`  
- `totalPages = 5`  
- `currentPage = 3`  
- `start = 20`, `end = 30`  
- `pageData = data[20..29]` (10 items)

#### 4. Meta

| Field | Formula | Notes |
|-------|---------|-------|
| `current_page` | `currentPage` | 1-based |
| `per_page` | per_page | Items per page |
| `total` | `data.length` | Total items |
| `total_pages` | `totalPages` | At least 1 |
| `has_next` | `currentPage < totalPages` | True if a next page exists |
| `has_prev` | `currentPage > 1` | True if a previous page exists |
| `from` | `start + 1` if page non-empty, else `null` | 1-based first item index |
| `to` | `Math.min(end, total)` if page non-empty, else `null` | 1-based last item index |

`from` and `to` use 1-based, human-readable indexing (e.g. “items 16–30 of 47”).

#### 5. Links (optional)

If `baseUrl` or `path` is provided:

- Append `?page=N` or `&page=N` depending on whether the URL already contains `?`
- Use `pageParam` (default `"page"`) for the query parameter name
- `first`, `prev`, `next`, `last` are built from `current_page` and `total_pages`
- Any link that does not apply (e.g. `prev` on page 1) is `null`

### Edge cases

| Case | Behavior |
|------|----------|
| Empty array | `data: []`, `meta.total: 0`, `meta.total_pages: 1`, `from`/`to`: `null` |
| Page beyond last page | Clamped to last page; returns last page’s data |
| `per_page` larger than total | Single page with all items |
| `per_page = 1` | One item per page |

### Complexity

- **Time:** O(1) for meta and links; O(`per_page`) for `Array.prototype.slice` (shallow copy of that slice).
- **Space:** O(`per_page`) for the `data` slice; O(1) extra for metadata and link strings.

### Invariants

1. `1 ≤ current_page ≤ total_pages` always.
2. `pageData.length ≤ per_page`.
3. `from` and `to` are 1-based indices, or `null` when the page is empty.
4. `from ≤ to` when both are non-null.

---

## License

MIT
