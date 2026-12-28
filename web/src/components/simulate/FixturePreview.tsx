'use client';

import { FIXTURE_SCHEMAS } from '@/lib';

type FixturePreviewProps = {
  dataset: string;
  count?: number;
  totalAvailable?: number;
};

export function FixturePreview({ dataset, count, totalAvailable }: FixturePreviewProps) {
  const schema = FIXTURE_SCHEMAS[dataset];
  if (!schema) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/80">
      <div className="border-b border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs font-medium text-zinc-400">
        Fixture type
      </div>
      <div className="space-y-2 p-3 text-xs">
        <p className="text-zinc-300">
          <span className="text-emerald-400">{schema.orm}</span>
          {count !== undefined && (
            <span className="ml-2 text-zinc-500">
              · {count} items{totalAvailable != null && count < totalAvailable ? ` of ${totalAvailable}` : ''}
            </span>
          )}
        </p>
        <pre className="overflow-x-auto rounded bg-zinc-900/80 p-2 font-mono text-zinc-400 scrollbar-green">
          {schema.sample}
        </pre>
      </div>
    </div>
  );
}
