'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Input, Textarea, Dropdown } from '@/components/ui';
import { SOURCE_OPTIONS, FIXTURES } from '@/lib';
import { FixturePreview } from './FixturePreview';

type SimulateConfigProps = {
  source: 'fixture' | 'csv';
  setSource: (v: 'fixture' | 'csv') => void;
  dataset: string;
  baseUrl: string;
  setBaseUrl: (v: string) => void;
  route: string;
  setRoute: (v: string) => void;
  per_page: number;
  setPer_page: (v: number) => void;
  csv: string;
  setCsv: (v: string) => void;
  onLoadCSV: () => void;
  onRunCsv: () => void;
  buildPageUrl: (page: number) => string;
  onFixtureChange: (value: string) => void;
  fixtureCount?: number;
  totalRecords: number | null;
  setTotalRecords: (v: number | null) => void;
};

export function SimulateConfig({
  source,
  setSource,
  dataset,
  baseUrl,
  setBaseUrl,
  route,
  setRoute,
  per_page,
  setPer_page,
  csv,
  setCsv,
  onLoadCSV,
  onRunCsv,
  buildPageUrl,
  onFixtureChange,
  fixtureCount,
  totalRecords,
  setTotalRecords,
}: SimulateConfigProps) {
  const [inputStr, setInputStr] = useState(String(per_page));
  const [syncedPerPage, setSyncedPerPage] = useState(per_page);
  if (syncedPerPage !== per_page) {
    setSyncedPerPage(per_page);
    setInputStr(String(per_page));
  }

  return (
    <aside className="space-y-4 rounded border border-zinc-800 bg-zinc-950/50 p-3 sm:p-4">
      <div className="border-b border-zinc-800 pb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          config
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="min-w-0 flex-1">
          <Dropdown
            label="source"
            value={source}
            options={SOURCE_OPTIONS}
            onChange={(v) => setSource(v)}
          />
        </div>
        {source === 'fixture' && (
          <div className="min-w-0 flex-1">
            <Dropdown
              label="fixture"
              value={dataset}
              options={FIXTURES}
              onChange={onFixtureChange}
            />
          </div>
        )}
      </div>

      {source === 'fixture' && (
        <>
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
              total records
            </label>
            <input
              type="number"
              min={1}
              max={fixtureCount ?? 10000}
              value={totalRecords ?? ''}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === '') {
                  setTotalRecords(null);
                  return;
                }
                const n = parseInt(raw, 10);
                if (!isNaN(n) && n >= 1) setTotalRecords(Math.min(n, fixtureCount ?? 10000));
              }}
              placeholder={fixtureCount ? `all (${fixtureCount})` : 'all'}
              className="w-full rounded border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-zinc-200 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/30 placeholder:text-zinc-500 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <p className="mt-1 text-xs text-zinc-500">
              {fixtureCount ? `Max ${fixtureCount} — leave empty for all` : 'Load fixture first'}
            </p>
          </div>
          <FixturePreview
            dataset={dataset}
            count={totalRecords ?? fixtureCount}
            totalAvailable={fixtureCount}
          />
        </>
      )}

      {source === 'csv' && (
        <div>
          <Textarea
            label="csv (header required)"
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            placeholder="id,name,email&#10;1,a,a@x.com"
            rows={4}
          />
          <button
            type="button"
            onClick={onLoadCSV}
            className="mt-2 min-h-[44px] border border-zinc-600 px-4 py-2.5 text-xs hover:bg-zinc-800 active:bg-zinc-700 sm:min-h-0 sm:py-1.5"
          >
            parse
          </button>
        </div>
      )}

      <Input
        label="route"
        value={route}
        onChange={(e) => setRoute(e.target.value)}
        hint="required — links = origin + route + ?page=N (origin auto-detected)"
      />

      <div className="flex flex-col items-center">
        <label className="mb-1.5 block w-full text-xs font-medium uppercase tracking-wider text-zinc-500">
          per_page
        </label>
        <div className="flex w-full items-center gap-0 overflow-hidden rounded border border-zinc-700 bg-zinc-900/80 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600/30">
          <button
            type="button"
            aria-label="Decrease"
            onClick={() => setPer_page(Math.max(1, per_page - 1))}
            className="flex h-10 w-12 shrink-0 items-center justify-center border-r border-zinc-700 text-xs text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-200 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-zinc-400"
            disabled={per_page <= 1}
          >
            −
          </button>
          <input
            type="number"
            min={1}
            max={100}
            value={inputStr}
            onChange={(e) => {
              const raw = e.target.value;
              setInputStr(raw);
              if (raw === '') return;
              const n = parseInt(raw, 10);
              if (!isNaN(n) && n >= 1 && n <= 100) setPer_page(n);
            }}
            onBlur={() => {
              if (inputStr === '' || inputStr === '-') {
                setInputStr('1');
                setPer_page(1);
              } else {
                const n = parseInt(inputStr, 10);
                if (isNaN(n) || n < 1) {
                  setInputStr('1');
                  setPer_page(1);
                } else if (n > 100) {
                  setInputStr('100');
                  setPer_page(100);
                } else {
                  setInputStr(String(n));
                  setPer_page(n);
                }
              }
            }}
            className="min-w-0 flex-1 border-0 bg-transparent px-2 py-2.5 text-center text-zinc-200 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button
            type="button"
            aria-label="Increase"
            onClick={() => setPer_page(Math.min(100, per_page + 1))}
            className="flex h-11 min-w-[44px] shrink-0 items-center justify-center border-l border-zinc-700 text-xs text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-200 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-zinc-400 sm:h-10 sm:w-12 sm:min-w-0"
            disabled={per_page >= 100}
          >
            +
          </button>
        </div>
      </div>

      <Input
        label="baseUrl (optional)"
        type="url"
        value={baseUrl}
        onChange={(e) => setBaseUrl(e.target.value)}
        placeholder="Leave empty to use current origin"
      />

      {source === 'fixture' ? (
        <Link
          href={buildPageUrl(1)}
          className="block w-full min-h-[44px] border border-emerald-700 bg-emerald-950/50 py-3 text-center text-emerald-400 hover:border-emerald-600 hover:bg-emerald-950/70 active:bg-emerald-950/80 sm:py-2.5"
        >
          run
        </Link>
      ) : (
        <button
          type="button"
          onClick={onRunCsv}
          className="block w-full min-h-[44px] border border-emerald-700 bg-emerald-950/50 py-3 text-center text-emerald-400 hover:border-emerald-600 hover:bg-emerald-950/70 active:bg-emerald-950/80 sm:py-2.5"
        >
          run
        </button>
      )}
    </aside>
  );
}
