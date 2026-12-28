'use client';

import { useState, useRef, useEffect } from 'react';

export type DropdownOption<T extends string = string> = {
  value: T;
  label: string;
};

type DropdownProps<T extends string> = {
  label?: string;
  value: T;
  options: readonly DropdownOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
};

export function Dropdown<T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select…',
  className = '',
  disabled = false,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {label && (
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500">
          {label}
        </label>
      )}
      <button
        type="button"
        onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
        className="flex min-h-[44px] w-full items-center justify-between border border-zinc-700 bg-zinc-900/80 px-3 py-2.5 text-left text-zinc-200 transition-colors hover:border-zinc-600 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600/30 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0"
      >
        <span className={`min-w-0 truncate ${selected ? '' : 'text-zinc-500'}`}>
          {selected?.label ?? placeholder}
        </span>
        <svg
          className={`ml-2 h-4 w-4 text-zinc-500 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-56 overflow-auto border border-zinc-700 bg-zinc-900 shadow-lg"
          role="listbox"
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={opt.value === value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`cursor-pointer px-3 py-3 text-sm transition-colors hover:bg-zinc-800 active:bg-zinc-700 sm:py-2.5 ${
                opt.value === value
                  ? 'bg-emerald-950/50 text-emerald-400'
                  : 'text-zinc-300'
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
