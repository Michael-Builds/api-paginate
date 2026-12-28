'use client';

type LoaderProps = {
  /** Optional label below the spinner */
  label?: string;
  /** Size: 'sm' | 'md' | 'lg' */
  size?: 'sm' | 'md' | 'lg';
  /** Inline (no centering) or block (centered in min height) */
  variant?: 'inline' | 'block';
};

const sizeClasses = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

export function Loader({ label = 'Loading…', size = 'md', variant = 'inline' }: LoaderProps) {
  const wrapperClass =
    variant === 'block'
      ? 'flex min-h-[200px] flex-col items-center justify-center gap-3'
      : 'flex flex-col items-center justify-center gap-3';

  return (
    <div className={wrapperClass} role="status" aria-label={label}>
      <div
        className={`animate-spin rounded-full border-emerald-500 border-t-transparent ${sizeClasses[size]}`}
        aria-hidden
      />
      {label ? (
        <span className="text-sm text-zinc-500">{label}</span>
      ) : null}
    </div>
  );
}
