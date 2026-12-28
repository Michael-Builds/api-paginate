'use client';

type Status = 'loading' | 'ready' | 'empty' | 'error' | 'warning';

type StatusBadgeProps = {
  status: Status;
  message?: string;
};

const statusConfig: Record<Status, { icon: string; label: string; className: string }> = {
  loading: {
    icon: '⟳',
    label: 'Loading',
    className: 'border-amber-700/60 bg-amber-950/30 text-amber-400',
  },
  ready: {
    icon: '✓',
    label: 'Ready',
    className: 'border-emerald-700/60 bg-emerald-950/30 text-emerald-400',
  },
  empty: {
    icon: '○',
    label: 'Empty',
    className: 'border-zinc-600/60 bg-zinc-900/50 text-zinc-500',
  },
  error: {
    icon: '✕',
    label: 'Error',
    className: 'border-red-700/60 bg-red-950/30 text-red-400',
  },
  warning: {
    icon: '!',
    label: 'Warning',
    className: 'border-amber-700/60 bg-amber-950/30 text-amber-400',
  },
};

export function StatusBadge({ status, message }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <div
      className={`inline-flex max-w-full min-w-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${config.className}`}
      role="status"
    >
      <span className="shrink-0 text-sm" aria-hidden>
        {config.icon}
      </span>
      <span className="min-w-0 truncate">{message ?? config.label}</span>
    </div>
  );
}
