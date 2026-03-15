'use client';

import Link from 'next/link';
import { Loader } from '@/components/ui';
import { CopyBtn } from './CopyBtn';
import { StatusBadge } from './StatusBadge';

type SimulateResult = {
  data: unknown[];
  meta: {
    current_page: number;
    total_pages: number;
    total: number;
    from: number | null;
    to: number | null;
    has_prev: boolean;
    has_next: boolean;
  };
  links: { first: string | null; prev: string | null; next: string | null; last: string | null };
};

type Status = 'loading' | 'ready' | 'empty' | 'error' | 'warning';

type SimulateOutputProps = {
  result: SimulateResult;
  currentPage: number;
  buildPageUrl: (page: number) => string;
  fullBase: string | undefined;
  loading?: boolean;
  error?: string;
};

function getStatus(props: SimulateOutputProps): { status: Status; message?: string } {
  const { result, loading, error } = props;
  if (loading) return { status: 'loading' };
  if (error) return { status: 'error', message: error };
  if (result.meta.total === 0) return { status: 'empty', message: 'No items' };
  if (result.data.length === 0 && result.meta.total_pages > 0)
    return { status: 'warning', message: 'Page out of range' };
  return { status: 'ready' };
}

export function SimulateOutput({
  result,
  currentPage,
  buildPageUrl,
  fullBase,
  loading = false,
  error,
}: SimulateOutputProps) {
  const fullResponse = JSON.stringify(result, null, 2);
  const { status, message } = getStatus({ result, currentPage, buildPageUrl, fullBase, loading, error });

  const linkClass = (disabled: boolean) =>
    disabled
      ? 'pointer-events-none cursor-not-allowed text-zinc-600'
      : 'cursor-pointer hover:text-zinc-100 active:text-zinc-200 min-h-[44px] min-w-[44px] flex items-center justify-center rounded sm:min-h-0 sm:min-w-0';

  return (
    <main className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border border-zinc-800 bg-zinc-950/50 px-3 py-3 sm:px-4 sm:py-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <StatusBadge status={status} message={message} />
          <div className="flex items-center gap-0.5 sm:gap-2">
            <Link href={buildPageUrl(1)} className={linkClass(!result.meta.has_prev)}>
              first
            </Link>
            <Link href={buildPageUrl(currentPage - 1)} className={linkClass(!result.meta.has_prev)}>
              prev
            </Link>
            <span className="min-w-[44px] px-1 text-center text-zinc-500 sm:min-w-0 sm:px-2">
              {result.meta.current_page} / {result.meta.total_pages}
            </span>
            <Link href={buildPageUrl(currentPage + 1)} className={linkClass(!result.meta.has_next)}>
              next
            </Link>
            <Link href={buildPageUrl(result.meta.total_pages)} className={linkClass(!result.meta.has_next)}>
              last
            </Link>
          </div>
        </div>
        <span className="text-xs text-zinc-500 sm:text-sm">
          {result.meta.from ?? 0}–{result.meta.to ?? 0} of {result.meta.total}
        </span>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden rounded border border-zinc-800">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/50 px-3 py-2">
          <span className="truncate text-[10px] text-zinc-500 sm:text-xs">response (data + meta + links)</span>
          {!loading && <CopyBtn text={fullResponse} />}
        </div>
        {loading ? (
          <div className="flex min-h-[180px] items-center justify-center sm:min-h-[200px]">
            <Loader size="md" label="Loading fixture…" />
          </div>
        ) : (
          <pre className="max-h-[min(50vh,420px)] overflow-auto scrollbar-green p-3 text-[11px] leading-relaxed sm:max-h-[420px] sm:p-4 sm:text-xs">
            {fullResponse}
          </pre>
        )}
      </div>

      <div className="rounded border border-zinc-800">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/50 px-3 py-2">
          <span className="truncate text-[10px] text-zinc-500 sm:text-xs">links (first · prev · next · last)</span>
          <CopyBtn text={JSON.stringify(result.links, null, 2)} />
        </div>
        <pre className="max-h-28 overflow-auto scrollbar-green p-3 text-[11px] text-zinc-400 sm:max-h-32 sm:p-4 sm:text-xs">
          {JSON.stringify(result.links, null, 2)}
        </pre>
      </div>
    </main>
  );
}
