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
      className="cursor-pointer rounded border border-zinc-600 px-2 py-1 text-xs text-zinc-400 hover:border-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
    >
      {ok ? '✓' : label}
    </button>
  );
}
