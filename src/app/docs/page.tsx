import { Header } from '@/components/layout';
import { AnimatedBackgroundPages } from '@/components/landing/AnimatedBackgroundPages';
import Link from 'next/link';

const DOCS_LINKS = [
  { href: '/', label: 'Paginator' },
  { href: '/simulate', label: 'Simulate' },
  { href: '/docs', label: 'Docs' },
];

const navItems = [
  { href: '#overview', label: 'Overview', num: '01' },
  { href: '#installation', label: 'Installation', num: '02' },
  { href: '#passing-data', label: 'Passing data', num: '03' },
  { href: '#api-reference', label: 'API reference', num: '04' },
  { href: '#examples', label: 'Examples', num: '05' },
  { href: '#simulator', label: 'Simulator', num: '06' },
];

export default function DocsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0b] font-mono text-sm">
      <div className="fixed inset-0 z-0">
        <AnimatedBackgroundPages />
      </div>

      <nav className="sticky top-0 z-20">
        <Header links={DOCS_LINKS} activeHref="/docs" glass />
      </nav>

      <main className="relative z-10 mx-auto flex max-w-6xl gap-8 px-3 py-8 sm:px-4 sm:py-10 md:px-6 md:py-12 lg:gap-16">
        {/* Sticky sidebar nav — desktop */}
        <aside className="hidden shrink-0 lg:block lg:w-44 xl:w-52">
          <nav className="sticky top-24 space-y-0.5">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              On this page
            </p>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-baseline gap-2 rounded-md py-1.5 pr-2 text-sm text-zinc-500 transition-colors hover:text-zinc-200"
              >
                <span className="font-mono text-xs text-zinc-600">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
        {/* Hero */}
        <div className="mb-10 rounded-2xl border border-zinc-800/60 bg-linear-to-br from-zinc-900/90 via-zinc-950/90 to-zinc-950 p-5 shadow-2xl ring-1 ring-white/5 sm:mb-12 sm:p-6 md:mb-16 md:p-8">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-400/90 sm:text-xs sm:tracking-[0.25em]">
            api-paginate
          </p>
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl md:text-4xl md:text-[2.5rem]">
            Documentation
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base md:text-lg">
            Paginate arrays in Node (and browsers). Returns JSON with <span className="text-emerald-400/90">data</span>, <span className="text-amber-400/90">meta</span>, and <span className="text-violet-400/90">links</span>—use it in your return when sending data to users.
          </p>
        </div>

        {/* Quick nav — mobile */}
        <div className="mb-10 flex flex-wrap gap-2 sm:mb-12 lg:mb-16">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="min-h-[44px] cursor-pointer rounded-lg border border-zinc-700/80 bg-zinc-900/50 px-3 py-2.5 text-xs font-medium text-zinc-400 transition-all hover:border-emerald-500/50 hover:bg-emerald-950/20 hover:text-emerald-400 active:bg-emerald-950/30 sm:min-h-0 sm:py-1.5"
            >
              <span className="font-mono text-zinc-600">{item.num}</span>
              <span className="ml-1.5">{item.label}</span>
            </a>
          ))}
        </div>

        {/* Overview */}
        <section id="overview" className="mb-14 scroll-mt-20 sm:mb-20 sm:scroll-mt-24">
          <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/50 pl-4 pr-4 pt-4 pb-4 border-l-4 border-l-emerald-500 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-emerald-400/80 sm:text-sm">01</span>
              <span className="h-px flex-1 bg-emerald-500/30" />
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">Overview</h2>
            </div>
          <p className="mb-4 leading-relaxed text-zinc-400">
            Takes any array and returns JSON{' '}
            <code className="rounded bg-emerald-950/50 px-1.5 py-0.5 text-emerald-400">data</code>,{' '}
            <code className="rounded bg-amber-950/50 px-1.5 py-0.5 text-amber-400">meta</code>,{' '}
            <code className="rounded bg-violet-950/50 px-1.5 py-0.5 text-violet-400">links</code>.
            It works with any data source—Mongoose, Prisma, Sequelize, raw SQL, or plain arrays.
          </p>
          <p className="mb-6 leading-relaxed text-zinc-300">
            Use it in your return when sending data to users. Pagination happens in memory—fetch your dataset, then pass it to{' '}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-emerald-400">paginate()</code> or{' '}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-emerald-400">paginateFromRequest()</code> in <code className="rounded bg-zinc-800 px-1 py-0.5 text-amber-400">res.json()</code>.
          </p>
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 shadow-lg -mx-1 sm:mx-0">
            <div className="border-b border-zinc-800 bg-zinc-900/50 px-3 py-2 text-[10px] text-zinc-500 sm:px-4 sm:text-xs">
              controller — use in return
            </div>
            <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
              <code className="text-zinc-300">
                <span className="text-zinc-600">// ESM / TypeScript</span>{'\n'}
                <span className="text-violet-400">import</span>{' '}
                <span className="text-cyan-400">&#123; paginateFromRequest &#125;</span>{' '}
                <span className="text-violet-400">from</span>{' '}
                <span className="text-amber-400">&apos;api-paginate&apos;</span>
                <span className="text-zinc-500">;</span>
                {'\n'}
                <span className="text-zinc-600">// CommonJS: const &#123; paginateFromRequest &#125; = require(&apos;api-paginate&apos;);</span>{'\n\n'}
                <span className="text-violet-400">const</span> users ={' '}
                <span className="text-violet-400">await</span>{' '}
                <span className="text-cyan-400">User.find</span>
                <span className="text-zinc-500">().lean();</span>
                {'\n'}
                <span className="text-cyan-400">return</span> res.
                <span className="text-cyan-400">json</span>
                <span className="text-zinc-500">(</span>
                <span className="text-cyan-400">paginateFromRequest</span>
                <span className="text-zinc-500">(req, users, &#123; per_page: 15 &#125;));</span>
                {'\n\n'}
                <span className="text-zinc-600">// returns data, meta, links — ready for users</span>
              </code>
            </pre>
          </div>
          </div>
        </section>

        {/* Installation */}
        <section id="installation" className="mb-14 scroll-mt-20 sm:mb-20 sm:scroll-mt-24">
          <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/50 pl-4 pr-4 pt-4 pb-4 border-l-4 border-l-amber-500 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-amber-400/80 sm:text-sm">02</span>
              <span className="h-px flex-1 bg-amber-500/30" />
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">Installation</h2>
            </div>
          <p className="mb-4 text-zinc-400">Install via npm or yarn:</p>
          <div className="mb-6 overflow-hidden rounded-xl border border-amber-900/40 bg-linear-to-r from-amber-950/30 to-zinc-950/80 p-4 font-mono">
            <span className="text-amber-400">$</span> npm install api-paginate
          </div>
          <p className="mb-4 text-zinc-400">The package ships as CommonJS and ESM. TypeScript types are included.</p>
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
            <pre className="overflow-x-auto p-3 text-xs text-zinc-300 sm:p-4 sm:text-sm">
              <code>
                <span className="text-zinc-600">// CommonJS (Node)</span>{'\n'}
                <span className="text-violet-400">const</span> &#123; paginate &#125; ={' '}
                <span className="text-violet-400">require</span>
                <span className="text-zinc-500">(</span>
                <span className="text-amber-400">&apos;api-paginate&apos;</span>
                <span className="text-zinc-500">);</span>
                {'\n\n'}
                <span className="text-zinc-600">// ESM / TypeScript</span>{'\n'}
                <span className="text-violet-400">import</span> &#123; paginate &#125;{' '}
                <span className="text-violet-400">from</span>{' '}
                <span className="text-amber-400">&apos;api-paginate&apos;</span>
                <span className="text-zinc-500">;</span>
              </code>
            </pre>
          </div>
          </div>
        </section>

        {/* Passing Data */}
        <section id="passing-data" className="mb-14 scroll-mt-20 sm:mb-20 sm:scroll-mt-24">
          <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/50 pl-4 pr-4 pt-4 pb-4 border-l-4 border-l-cyan-500 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-cyan-400/80 sm:text-sm">03</span>
              <span className="h-px flex-1 bg-cyan-500/30" />
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">Passing Data</h2>
            </div>
          <p className="mb-8 text-zinc-400">
            Accepts any array. Below are common formats from different ORMs.
          </p>

          <div className="space-y-6">
            {/* Mongoose */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 transition hover:border-zinc-700">
              <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="font-semibold text-zinc-200">Mongoose</span>
                <span className="text-xs text-zinc-500">_id, __v</span>
              </div>
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                <code>
                  <span className="text-zinc-600">// Use .lean() to get plain objects</span>{'\n'}
                  <span className="text-violet-400">const</span> docs = <span className="text-violet-400">await</span>{' '}
                  <span className="text-cyan-400">User.find</span>
                  <span className="text-zinc-500">().lean();</span>{'\n'}
                  <span className="text-violet-400">const</span> result = <span className="text-cyan-400">paginate</span>
                  <span className="text-zinc-500">(docs,</span>{' '}
                  <span className="text-zinc-400">{'{'}</span>{'\n'}
                  {'  '}<span className="text-cyan-300">current_page</span>: <span className="text-emerald-400">1</span>,{' '}
                  <span className="text-cyan-300">per_page</span>: <span className="text-emerald-400">20</span>,{' '}
                  <span className="text-cyan-300">route</span>: <span className="text-amber-400">&apos;/users&apos;</span>{'\n'}
                  <span className="text-zinc-400">{'});'}</span>
                  {'\n'}
                  <span className="text-zinc-600">// result.data, result.meta, result.links</span>
                </code>
              </pre>
            </div>

            {/* Prisma */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 transition hover:border-zinc-700">
              <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-zinc-500" />
                <span className="font-semibold text-zinc-200">Prisma</span>
                <span className="text-xs text-zinc-500">camelCase, id</span>
              </div>
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                <code>
                  <span className="text-zinc-600">// findMany returns plain objects by default</span>{'\n'}
                  <span className="text-violet-400">const</span> products = <span className="text-violet-400">await</span>{' '}
                  <span className="text-cyan-400">prisma.product.findMany</span>
                  <span className="text-zinc-500">();</span>{'\n'}
                  <span className="text-violet-400">const</span> result = <span className="text-cyan-400">paginate</span>
                  <span className="text-zinc-500">(products,</span>{'\n'}
                  {'  '}<span className="text-zinc-400">{'{'}</span>{'\n'}
                  {'    '}<span className="text-cyan-300">current_page</span>: <span className="text-emerald-400">2</span>,{' '}
                  <span className="text-cyan-300">per_page</span>: <span className="text-emerald-400">10</span>,{' '}
                  <span className="text-cyan-300">route</span>: <span className="text-amber-400">&apos;/products&apos;</span>{'\n'}
                  {'  '}<span className="text-zinc-400">{'});'}</span>
                </code>
              </pre>
            </div>

            {/* Sequelize / TypeORM */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 transition hover:border-zinc-700">
              <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                <span className="font-semibold text-zinc-200">Sequelize / TypeORM</span>
                <span className="text-xs text-zinc-500">snake_case, created_at</span>
              </div>
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                <code>
                  <span className="text-zinc-600">// Use raw: true for plain row objects</span>{'\n'}
                  <span className="text-violet-400">const</span> posts = <span className="text-violet-400">await</span>{' '}
                  <span className="text-cyan-400">Post.findAll</span>
                  <span className="text-zinc-500">({'{'} raw: true {'}'});</span>{'\n'}
                  <span className="text-violet-400">const</span> result = <span className="text-cyan-400">paginate</span>
                  <span className="text-zinc-500">(posts,</span>{'\n'}
                  {'  '}<span className="text-zinc-400">{'{ current_page: 1, per_page: 15, route: \'/posts\' });'}</span>
                </code>
              </pre>
            </div>

            {/* Raw SQL / Knex */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 transition hover:border-zinc-700">
              <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span className="font-semibold text-zinc-200">Raw SQL / Knex</span>
                <span className="text-xs text-zinc-500">flat row objects</span>
              </div>
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                <code>
                  <span className="text-zinc-600">// Raw query returns rows; pass array to paginate</span>{'\n'}
                  <span className="text-violet-400">const</span> rows = <span className="text-violet-400">await</span>{' '}
                  <span className="text-cyan-400">db.raw</span>
                  <span className="text-zinc-500">(</span>
                  <span className="text-amber-400">&apos;SELECT * FROM orders ORDER BY created_at DESC&apos;</span>
                  <span className="text-zinc-500">);</span>{'\n'}
                  <span className="text-violet-400">const</span> orders = <span className="text-zinc-500">rows.rows ?? rows;</span>{'\n'}
                  <span className="text-violet-400">const</span> result = <span className="text-cyan-400">paginate</span>
                  <span className="text-zinc-500">(orders, {'{'} current_page: 3, per_page: 25 {'});'}</span>
                </code>
              </pre>
            </div>

            {/* JSON API */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 transition hover:border-zinc-700">
              <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                <span className="font-semibold text-zinc-200">JSON API</span>
                <span className="text-xs text-zinc-500">nested attributes</span>
              </div>
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                <code>
                  <span className="text-zinc-600">// Any array shape works—id, type, attributes, etc.</span>{'\n'}
                  <span className="text-violet-400">const</span> items = <span className="text-zinc-400">[</span>{'\n'}
                  {'  {'} id: <span className="text-amber-400">&apos;a1&apos;</span>, type: <span className="text-amber-400">&apos;article&apos;</span>, attributes: {'{ title, tags '}{'}'}{'},'}{'\n'}
                  {'  {'} id: <span className="text-amber-400">&apos;a2&apos;</span>, type: <span className="text-amber-400">&apos;comment&apos;</span>, attributes: {'{ body, author '}{'}'}{'}'}{'\n'}
                  <span className="text-zinc-400">];</span>{'\n'}
                  <span className="text-violet-400">const</span> result = <span className="text-cyan-400">paginate</span>
                  <span className="text-zinc-500">(items, {'{'} per_page: 5, current_page: 1 {'});'}</span>
                </code>
              </pre>
            </div>

            {/* CSV (client-side) */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 transition hover:border-zinc-700">
              <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                <span className="font-semibold text-zinc-200">CSV (client-side)</span>
                <span className="text-xs text-zinc-500">parse to array</span>
              </div>
              <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                <code>
                  <span className="text-zinc-600">// Parse CSV to array of objects, then paginate</span>{'\n'}
                  <span className="text-violet-400">const</span> lines = <span className="text-cyan-400">csvText</span>.<span className="text-cyan-400">trim</span>().<span className="text-cyan-400">split</span>(<span className="text-amber-400">&apos;\n&apos;</span>);{'\n'}
                  <span className="text-violet-400">const</span> headers = <span className="text-cyan-400">lines</span>[<span className="text-emerald-400">0</span>].<span className="text-cyan-400">split</span>(<span className="text-amber-400">&apos;,&apos;</span>);{'\n'}
                  <span className="text-violet-400">const</span> data = lines.<span className="text-cyan-400">slice</span>(<span className="text-emerald-400">1</span>).<span className="text-cyan-400">map</span>(line =&gt; {'{'}{'\n'}
                  {'  '}<span className="text-violet-400">const</span> vals = <span className="text-cyan-400">line.split</span>(<span className="text-amber-400">&apos;,&apos;</span>);{'\n'}
                  {'  '}<span className="text-violet-400">return</span> Object.<span className="text-cyan-400">fromEntries</span>(headers.<span className="text-cyan-400">map</span>((h, i) =&gt; [h, vals[i]]));{'\n'}
                  {'}'});{'\n'}
                  <span className="text-violet-400">const</span> result = <span className="text-cyan-400">paginate</span>
                  <span className="text-zinc-500">(data, {'{'} page: 1, perPage: 10 {'});'}</span>
                </code>
              </pre>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-emerald-800/50 bg-emerald-950/20 p-5">
            <p className="text-zinc-300">
              <strong className="text-emerald-400">Note:</strong> Paginator does not fetch data. Provide a plain array—use <code className="rounded bg-zinc-800/80 px-1 text-emerald-400">.lean()</code>, <code className="rounded bg-zinc-800/80 px-1 text-emerald-400">.toJSON()</code>, or <code className="rounded bg-zinc-800/80 px-1 text-emerald-400">raw: true</code>.
            </p>
          </div>
          </div>
        </section>

        {/* API Reference */}
        <section id="api-reference" className="mb-14 scroll-mt-20 sm:mb-20 sm:scroll-mt-24">
          <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/50 pl-4 pr-4 pt-4 pb-4 border-l-4 border-l-violet-500 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-violet-400/80 sm:text-sm">04</span>
              <span className="h-px flex-1 bg-violet-500/30" />
              <h2 className="text-xl font-semibold tracking-tight text-zinc-100">API Reference</h2>
            </div>

          <h3 className="mb-4 text-lg font-semibold text-zinc-200">
            <code className="rounded bg-violet-950/50 px-2 py-1 text-violet-400">paginate(data, options?)</code>
          </h3>
          <p className="mb-6 text-zinc-400">
            Returns <code className="text-emerald-400">data</code>, <code className="text-amber-400">meta</code>, and <code className="text-violet-400">links</code>.
          </p>

          <h4 className="mb-3 font-semibold text-zinc-300">Parameters</h4>
          <div className="mb-8 overflow-x-auto overflow-y-hidden rounded-xl border border-zinc-800">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-zinc-700 bg-zinc-900/80">
                  <th className="px-4 py-3 text-left font-mono text-zinc-200">Parameter</th>
                  <th className="px-4 py-3 text-left text-zinc-200">Type</th>
                  <th className="px-4 py-3 text-left text-zinc-200">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                <tr><td className="px-4 py-3 font-mono text-cyan-400">data</td><td className="px-4 py-3 text-zinc-500">T[]</td><td className="px-4 py-3 text-zinc-400">Array to paginate</td></tr>
                <tr><td className="px-4 py-3 font-mono text-cyan-400">options.current_page</td><td className="px-4 py-3 text-zinc-500">number</td><td className="px-4 py-3 text-zinc-400">Current page, 1-based (default: 1)</td></tr>
                <tr><td className="px-4 py-3 font-mono text-cyan-400">options.per_page</td><td className="px-4 py-3 text-zinc-500">number</td><td className="px-4 py-3 text-zinc-400">Items per page (default: 15)</td></tr>
                <tr><td className="px-4 py-3 font-mono text-cyan-400">options.route</td><td className="px-4 py-3 text-zinc-500">string</td><td className="px-4 py-3 text-zinc-400">Route for links (e.g. /api/users); combined with configured baseUrl or auto-detected origin</td></tr>
                <tr><td className="px-4 py-3 font-mono text-cyan-400">options.baseUrl</td><td className="px-4 py-3 text-zinc-500">string</td><td className="px-4 py-3 text-zinc-400">Optional override; prefer route + configure</td></tr>
                <tr><td className="px-4 py-3 font-mono text-cyan-400">options.pageParam</td><td className="px-4 py-3 text-zinc-500">string</td><td className="px-4 py-3 text-zinc-400">Query param name (default: &quot;page&quot;)</td></tr>
              </tbody>
            </table>
          </div>

          <h4 className="mb-3 font-semibold text-zinc-300">Return value</h4>
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
            <pre className="overflow-x-auto p-3 text-[11px] leading-relaxed sm:p-4 sm:text-xs">
              <code>
                <span className="text-zinc-400">{'{'}</span>{' '}
                <span className="text-cyan-400">data</span>,{' '}
                <span className="text-amber-400">meta</span>
                <span className="text-zinc-500">: {'{'}</span>{' '}
                <span className="text-cyan-300">current_page</span>,{' '}
                <span className="text-cyan-300">per_page</span>,{' '}
                <span className="text-cyan-300">total</span>,{' '}
                <span className="text-zinc-600">...</span>{' '}
                <span className="text-zinc-500">{'}'}, links: {'{'}</span>{' '}
                <span className="text-cyan-300">first</span>,{' '}
                <span className="text-cyan-300">prev</span>,{' '}
                <span className="text-cyan-300">next</span>,{' '}
                <span className="text-cyan-300">last</span>{' '}
                <span className="text-zinc-500">{'} '}</span>
                <span className="text-zinc-400">{'}'}</span>
              </code>
            </pre>
          </div>
          </div>
        </section>

        {/* Examples */}
        <section id="examples" className="mb-14 scroll-mt-20 sm:mb-20 sm:scroll-mt-24">
          <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/50 pl-4 pr-4 pt-4 pb-4 border-l-4 border-l-rose-500 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-rose-400/80 sm:text-sm">05</span>
              <span className="h-px flex-1 bg-rose-500/30" />
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">Examples</h2>
            </div>

          <div className="space-y-8">
            <div>
              <h3 className="mb-3 font-semibold text-zinc-200">Express</h3>
              <p className="mb-2 text-sm text-zinc-500">Configure once in app.ts or server.ts; in route files only use paginateFromRequest.</p>
              <div className="space-y-3">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                  <div className="mb-2 text-xs text-zinc-500">app.ts or server.ts (entry point)</div>
                  <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                    <code>
                      <span className="text-violet-400">import</span> &#123; configure &#125; <span className="text-violet-400">from</span> <span className="text-amber-400">&apos;api-paginate&apos;</span>
                      <span className="text-zinc-500">;</span>{'\n\n'}
                      <span className="text-cyan-400">configure</span>({'{ baseUrl: process.env.API_BASE_URL }'}
                      <span className="text-zinc-500">);</span>
                    </code>
                  </pre>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                  <div className="mb-2 text-xs text-zinc-500">routes/users.ts (no configure here)</div>
                  <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                    <code>
                      <span className="text-violet-400">import</span> &#123; paginateFromRequest &#125; <span className="text-violet-400">from</span> <span className="text-amber-400">&apos;api-paginate&apos;</span>
                      <span className="text-zinc-500">;</span>{'\n\n'}
                      <span className="text-cyan-400">app.get</span>
                      <span className="text-zinc-500">(</span>
                      <span className="text-amber-400">&apos;/users&apos;</span>
                      <span className="text-zinc-500">,</span>{' '}
                      <span className="text-violet-400">async</span>{' '}
                      <span className="text-zinc-500">(req, res) =&gt; {'{'}</span>{'\n'}
                      {'  '}<span className="text-violet-400">try</span> {'{'}{'\n'}
                      {'    '}<span className="text-violet-400">const</span> users ={' '}
                      <span className="text-violet-400">await</span>{' '}
                      <span className="text-cyan-400">User.find</span>
                      <span className="text-zinc-500">().lean();</span>{'\n'}
                      {'    '}<span className="text-cyan-400">res.json</span>
                      <span className="text-zinc-500">(</span>
                      <span className="text-cyan-400">paginateFromRequest</span>
                      <span className="text-zinc-500">(req, users, &#123; route: </span>
                      <span className="text-amber-400">&apos;/users&apos;</span>
                      <span className="text-zinc-500">, per_page: 15 &#125;));</span>{'\n'}
                      {'  '}<span className="text-zinc-500">{'}'} <span className="text-violet-400">catch</span> {'(err)'} {'{'}</span>{'\n'}
                      {'    '}<span className="text-cyan-400">res.status</span>
                      <span className="text-zinc-500">(</span>
                      <span className="text-emerald-400">500</span>
                      <span className="text-zinc-500">).json({'{ error: err.message }'});</span>{'\n'}
                      {'  '}<span className="text-zinc-500">{'}'}</span>{'\n'}
                      <span className="text-zinc-500">{'});'}</span>
                    </code>
                  </pre>
                </div>
              </div>
            </div>
            <div>
              <h3 className="mb-3 font-semibold text-zinc-200">Next.js API route</h3>
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                  <code>
                    <span className="text-violet-400">export async function</span>{' '}
                    <span className="text-cyan-400">GET</span>
                    <span className="text-zinc-500">(request: Request) {'{'}</span>{'\n'}
                    {'  '}<span className="text-violet-400">const</span>{' '}
                    <span className="text-zinc-400">{'{'} searchParams {'}'}</span> ={' '}
                    <span className="text-violet-400">new</span>{' '}
                    <span className="text-cyan-400">URL</span>
                    <span className="text-zinc-500">(request.url);</span>{'\n'}
                    {'  '}<span className="text-violet-400">const</span> result ={' '}
                    <span className="text-cyan-400">paginate</span>
                    <span className="text-zinc-500">(users, {'{'}</span>{'\n'}
                    {'    '}<span className="text-cyan-300">current_page</span>:{' '}
                    <span className="text-cyan-400">parseInt</span>
                    <span className="text-zinc-500">(searchParams.get(</span>
                    <span className="text-amber-400">&apos;page&apos;</span>
                    <span className="text-zinc-500">) || </span>
                    <span className="text-amber-400">&apos;1&apos;</span>
                    <span className="text-zinc-500">),</span>{'\n'}
                    {'    '}<span className="text-cyan-300">per_page</span>: <span className="text-emerald-400">15</span>,{'\n'}
                    {'    '}<span className="text-cyan-300">route</span>: <span className="text-amber-400">&apos;/api/users&apos;</span>,{'\n'}
                    {'  '}<span className="text-zinc-500">{'});'}</span>{'\n'}
                    {'  '}<span className="text-violet-400">return</span>{' '}
                    <span className="text-cyan-400">Response.json</span>
                    <span className="text-zinc-500">(result);</span>{'\n'}
                    <span className="text-zinc-500">{'}'}</span>
                  </code>
                </pre>
              </div>
            </div>
            <div>
              <h3 className="mb-3 font-semibold text-zinc-200">Client-side</h3>
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                <pre className="overflow-x-auto p-3 text-xs leading-relaxed sm:p-4 sm:text-sm">
                  <code>
                    <span className="text-violet-400">import</span> {'{ paginate }'} <span className="text-violet-400">from</span> <span className="text-amber-400">&apos;api-paginate&apos;</span>
                    <span className="text-zinc-500">;</span>{'\n\n'}
                    <span className="text-violet-400">const</span> result ={' '}
                    <span className="text-cyan-400">paginate</span>
                    <span className="text-zinc-500">(items, {'{'}</span>{' '}
                    <span className="text-cyan-300">current_page</span>: <span className="text-emerald-400">2</span>,{' '}
                    <span className="text-cyan-300">per_page</span>: <span className="text-emerald-400">10</span>,{' '}
                    <span className="text-cyan-300">route</span>: <span className="text-amber-400">&apos;/api/items&apos;</span>
                    <span className="text-zinc-500">{' });'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Simulator CTA */}
        <section id="simulator" className="mb-14 scroll-mt-20 sm:mb-20 sm:scroll-mt-24">
          <div className="overflow-hidden rounded-2xl border border-emerald-800/40 border-l-4 border-l-emerald-500 bg-linear-to-br from-emerald-950/40 to-zinc-950/80 p-5 shadow-xl sm:p-6 md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-emerald-400/80 sm:text-sm">06</span>
              <span className="h-px flex-1 bg-emerald-500/30" />
            </div>
            <h2 className="mb-3 text-lg font-semibold text-zinc-100 sm:text-xl">Try it in the Simulator</h2>
            <p className="mb-6 text-zinc-400">
              See pagination in action—use pre-built fixtures or paste CSV. In your API, use api-paginate in the return (e.g. <code className="rounded bg-zinc-800/80 px-1 text-emerald-400">res.json(paginateFromRequest(...))</code>).
            </p>
            <Link
              href="/simulate"
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 font-medium text-zinc-950 transition hover:bg-emerald-500"
            >
              Open Simulator
            </Link>
          </div>
        </section>

        <footer className="border-t border-zinc-800/60 pt-8 text-center text-xs text-zinc-600">
          api-paginate · array pagination for Node
        </footer>
        </div>
      </main>
    </div>
  );
}
