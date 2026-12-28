'use client';

import { forwardRef } from 'react';

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, className = '', ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={`w-full resize-y border border-zinc-700 bg-zinc-900/80 px-3 py-2.5 font-mono text-xs text-zinc-200 placeholder-zinc-500 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600/30 ${className}`}
        {...props}
      />
      {hint && <p className="mt-1.5 text-[11px] text-zinc-600">{hint}</p>}
    </div>
  )
);

Textarea.displayName = 'Textarea';
