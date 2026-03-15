import Link from "next/link";
import { AnimatedBackground } from "@/components/landing/AnimatedBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0b]">
      {/* Background layer: full-bleed behind everything */}
      <div className="absolute inset-0 z-0">
        <AnimatedBackground />
      </div>
      {/* Content layers above background */}
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-6 sm:py-4">
        <span className="font-semibold text-zinc-100 text-sm sm:text-base">Paginator</span>
        <nav className="flex gap-3 sm:gap-6">
          <Link href="/simulate" className="min-h-[44px] min-w-[44px] cursor-pointer flex items-center justify-center rounded-md text-sm text-zinc-400 hover:text-emerald-400 active:bg-white/5 sm:min-h-0 sm:min-w-0 sm:justify-start">
            Simulate
          </Link>
          <Link href="/docs" className="min-h-[44px] min-w-[44px] cursor-pointer flex items-center justify-center rounded-md text-sm text-zinc-400 hover:text-emerald-400 active:bg-white/5 sm:min-h-0 sm:min-w-0 sm:justify-start">
            Docs
          </Link>
        </nav>
      </header>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-20 pb-6 sm:px-6 sm:pt-24 sm:pb-8">
        <div className="mx-auto w-full max-w-2xl text-center">
          {/* Badge */}
          <p className="mb-3 text-sm font-medium tracking-wide text-emerald-400/90">
            Paginate arrays, get JSON
          </p>

          <h1 className="mb-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
            Turn arrays
            <br />
            <span className="text-emerald-400">
              into pages
            </span>
          </h1>

          <p className="mb-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Use it in your return when sending data to users. Works with any array—Mongoose, Prisma, Sequelize, raw SQL, or plain JS.
            No magic. No setup.
          </p>

          <div className="mb-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/simulate"
              className="w-full min-h-[44px] cursor-pointer rounded-lg bg-emerald-500 px-6 py-3 text-center font-semibold text-zinc-950 transition hover:bg-emerald-400 active:bg-emerald-600 sm:min-h-0 sm:w-auto sm:py-2.5"
            >
              Try it free
            </Link>
            <Link
              href="/docs"
              className="w-full min-h-[44px] cursor-pointer rounded-lg border border-emerald-500/50 px-6 py-3 text-center font-medium text-zinc-300 transition hover:border-emerald-400/70 hover:bg-emerald-950/30 active:bg-emerald-950/50 sm:min-h-0 sm:w-auto sm:py-2.5"
            >
              Read the docs
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 text-left shadow-lg -mx-1 sm:mx-0">
            <div className="border-b border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-500 sm:px-4">
              Use in your return
            </div>
            <pre className="overflow-x-auto whitespace-pre p-3 text-left text-xs leading-relaxed sm:p-4 sm:text-sm">
              <code className="text-zinc-300">
                <span className="text-zinc-600">{"    // ESM / TypeScript\n"}</span>
                <span className="text-zinc-600">{"    "}</span>
                <span className="text-violet-400">import</span>
                {" "}
                <span className="text-cyan-400">{"{ paginateFromRequest }"}</span>
                {" "}
                <span className="text-violet-400">from</span>
                {" "}
                <span className="text-amber-400">&apos;api-paginate&apos;</span>
                <span className="text-zinc-500">;</span>
                {"\n"}
                <span className="text-zinc-600">{"    // CommonJS: const { paginateFromRequest } = require('api-paginate');\n\n"}</span>
                <span className="text-zinc-600">{"    "}</span>
                <span className="text-violet-400">const</span> users ={" "}
                <span className="text-violet-400">await</span>{" "}
                <span className="text-cyan-400">User.find</span>
                <span className="text-zinc-500">().lean();</span>
                {"\n"}
                <span className="text-zinc-600">{"    "}</span>
                <span className="text-cyan-400">return</span> res.
                <span className="text-cyan-400">json</span>
                <span className="text-zinc-500">(</span>
                <span className="text-cyan-400">paginateFromRequest</span>
                <span className="text-zinc-500">(req, users, {"{ per_page: "}</span>
                <span className="text-emerald-400">15</span>
                <span className="text-zinc-500">{" }));"}</span>
                {"\n"}
                <span className="text-zinc-600">{"    // returns data, meta, links — ready for users"}</span>
              </code>
            </pre>
          </div>

          <p className="mt-4 text-xs text-zinc-500 sm:text-sm">
            <code className="block overflow-x-auto rounded bg-zinc-800/80 px-2 py-2 text-zinc-400 sm:inline-block sm:py-1">
              npm install api-paginate
            </code>
          </p>
        </div>
      </div>
    </div>
  );
}
