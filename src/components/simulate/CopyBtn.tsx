'use client';

import { useState } from 'react';

type CopyBtnProps = { text: string; label?: string };

export function CopyBtn({ text, label = 'copy' }: CopyBtnProps) {
  const [ok, setOk] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setOk(true);
      setTimeout(() => setOk(false), 1200);
    });
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={ok ? 'Copied' : 'Copy to clipboard'}
      className="min-h-[44px] min-w-[44px] cursor-pointer shrink-0 rounded border border-zinc-600 px-3 py-2 text-xs text-zinc-400 hover:border-zinc-500 hover:bg-zinc-800 hover:text-zinc-200 active:bg-zinc-700 sm:min-h-0 sm:min-w-0 sm:px-2 sm:py-1"
    >
      {ok ? '✓' : label}
    </button>
  );
}
