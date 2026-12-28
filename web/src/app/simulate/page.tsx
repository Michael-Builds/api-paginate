'use client';

import { useState, useEffect, useSyncExternalStore, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { paginate, configure } from 'api-paginate';
import { Header } from '@/components/layout';
import { AnimatedBackgroundPages } from '@/components/landing/AnimatedBackgroundPages';
import { SimulateConfig, SimulateOutput } from '@/components/simulate';
import { Loader } from '@/components/ui';
import { parseCSV, FIXTURE_ROUTES } from '@/lib';

const SIMULATE_LINKS = [
  { href: '/', label: 'Paginator' },
  { href: '/simulate', label: 'Simulate' },
  { href: '/docs', label: 'Docs' },
];

const subscribeNoop = () => () => {};

const CSV_STORAGE_KEY = 'paginator-csv-text';

// Storage can be blocked or full. The simulator still works without it.
function readSavedCsv(): string {
  try {
    return sessionStorage.getItem(CSV_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function saveCsv(text: string) {
  try {
    sessionStorage.setItem(CSV_STORAGE_KEY, text);
  } catch {}
}

function SimulateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // False while prerendering and hydrating, true in the browser after that
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);

  const [source, setSource] = useState<'fixture' | 'csv'>('fixture');
  const [dataset, setDataset] = useState('mongoose-users');
  const [baseUrl, setBaseUrl] = useState('');
  const [route, setRoute] = useState('/users');
  const [per_page, setPer_page] = useState(10);
  const [totalRecords, setTotalRecords] = useState<number | null>(null);
  const [csv, setCsv] = useState('');
  const [data, setData] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [syncedQuery, setSyncedQuery] = useState<string | null>(null);
  const [activeData, setActiveData] = useState<string | null>(null);

  // Copy the URL params into the form whenever they change
  const query = searchParams.toString();
  if (mounted && syncedQuery !== query) {
    setSyncedQuery(query);
    const ds = searchParams.get('dataset');
    const base = searchParams.get('baseUrl');
    const r = searchParams.get('route');
    const pp = searchParams.get('per_page') ?? searchParams.get('perPage');
    const total = searchParams.get('total');
    const src = searchParams.get('source');
    if (ds) setDataset(ds);
    if (base) {
      setBaseUrl(base);
    } else if (window.location.origin) {
      setBaseUrl(window.location.origin);
    }
    if (r) setRoute(r);
    if (pp) setPer_page(Math.max(1, parseInt(pp, 10) || 10));
    if (total !== null && total !== undefined) {
      const n = parseInt(total, 10);
      setTotalRecords(n > 0 ? n : null);
    }
    if (src === 'fixture' || src === 'csv') setSource(src);
  }

  // Switch data when the source or fixture changes, once the URL params are applied
  const wantedData = source === 'csv' ? 'csv' : `fixture:${dataset}`;
  if (mounted && syncedQuery === query && activeData !== wantedData) {
    setActiveData(wantedData);
    setError('');
    setLoading(source === 'fixture');
    if (source === 'csv') {
      const text = csv || readSavedCsv();
      setCsv(text);
      setData(parseCSV(text));
    }
  }

  const currentPage = mounted ? Math.max(1, parseInt(searchParams.get('page') || '1', 10)) : 1;
  const fullBase = baseUrl ? `${baseUrl.replace(/\/$/, '')}${route}` : undefined;

  useEffect(() => {
    if (baseUrl) configure({ baseUrl: baseUrl.trim() });
  }, [baseUrl]);

  const displayData = source === 'fixture' && totalRecords != null && totalRecords > 0
    ? data.slice(0, totalRecords)
    : data;
  const result = paginate(displayData, {
    current_page: currentPage,
    per_page,
    ...(baseUrl ? { baseUrl: fullBase } : { route }),
  });

  useEffect(() => {
    if (!activeData?.startsWith('fixture:')) return;
    let stale = false;
    fetch(`/api/fixtures/${activeData.slice('fixture:'.length)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Fetch failed'))))
      .then((rows) => {
        if (!stale) setData(rows);
      })
      .catch(() => {
        if (!stale) setError('Failed to load fixture');
      })
      .finally(() => {
        if (!stale) setLoading(false);
      });
    return () => {
      stale = true;
    };
  }, [activeData]);

  const buildPageUrl = (page: number) => {
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('dataset', dataset);
    params.set('baseUrl', baseUrl);
    params.set('route', route);
    params.set('per_page', String(per_page));
    if (totalRecords != null) params.set('total', String(totalRecords));
    params.set('source', source);
    return `/simulate?${params.toString()}`;
  };

  const handleFixtureChange = (value: string) => {
    setDataset(value);
    const r = FIXTURE_ROUTES[value];
    if (r) setRoute(r);
  };

  const handleLoadCSV = () => {
    if (!csv.trim()) {
      setError('Paste CSV first');
      return false;
    }
    const parsed = parseCSV(csv);
    setData(parsed);
    setError(parsed.length ? '' : 'Header + 1 row min');
    if (parsed.length) saveCsv(csv);
    return parsed.length > 0;
  };

  const handleRunCsv = () => {
    if (handleLoadCSV()) router.push(buildPageUrl(1));
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0d0d]">
        <Loader size="lg" variant="block" label="Loading…" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0d0d0d] font-mono text-sm text-zinc-300">
      <div className="absolute inset-0 z-0">
        <AnimatedBackgroundPages />
      </div>
      <header className="sticky top-0 z-20">
        <Header
          links={SIMULATE_LINKS}
          activeHref="/simulate"
          subtitle="use in your return · data, meta, links"
          glass
        />
      </header>
      <div className="relative z-10 mx-auto w-full max-w-6xl px-3 py-4 sm:px-4 sm:py-6 md:w-[90%] md:max-w-full">
        {/* Mobile: stacked (flex col). Md+: config left, response/data right */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[500px_1fr] md:gap-6">
          <SimulateConfig
            source={source}
            setSource={setSource}
            dataset={dataset}
            baseUrl={baseUrl}
            setBaseUrl={setBaseUrl}
            route={route}
            setRoute={setRoute}
            per_page={per_page}
            setPer_page={setPer_page}
            csv={csv}
            setCsv={setCsv}
            onLoadCSV={handleLoadCSV}
            onRunCsv={handleRunCsv}
            buildPageUrl={buildPageUrl}
            onFixtureChange={handleFixtureChange}
            fixtureCount={source === 'fixture' && data.length > 0 ? data.length : undefined}
            totalRecords={totalRecords}
            setTotalRecords={setTotalRecords}
          />
          <div className="flex flex-col gap-4">
            <SimulateOutput
              result={result}
              currentPage={currentPage}
              buildPageUrl={buildPageUrl}
              fullBase={fullBase}
              loading={loading}
              error={error}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SimulatePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0d0d0d]">
          <Loader size="lg" variant="block" label="Loading…" />
        </div>
      }
    >
      <SimulateContent />
    </Suspense>
  );
}
