import Link from 'next/link';

export type NavLink = { href: string; label: string };

type HeaderProps = {
  links: NavLink[];
  activeHref?: string;
  subtitle?: string;
  className?: string;
  /** Glassmorphism style (for use over animated backgrounds) */
  glass?: boolean;
};

const glassClasses =
  'border-b border-white/10 bg-white/5 shadow-lg shadow-black/5 backdrop-blur-xl px-3 py-3 sm:px-4 sm:py-4';
const defaultClasses = 'border-b border-zinc-800 bg-zinc-950/80 px-3 py-4 sm:px-4 sm:py-6';

export function Header({ links, activeHref, subtitle, className = '', glass = false }: HeaderProps) {
  const brandLink = links.find((l) => l.href === '/' && l.label.toLowerCase() === 'paginator');
  const navLinks = links.filter((l) => !(l.href === '/' && l.label.toLowerCase() === 'paginator'));

  return (
    <header
      className={`${glass ? glassClasses : defaultClasses} ${className}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden">
        {/* Left: brand only (mobile: Paginator alone on left) */}
        <div className="shrink-0">
          {brandLink && (
            <Link
              href={brandLink.href}
              className="flex items-center font-semibold text-zinc-100 min-h-[44px] min-w-[44px] justify-center rounded-md text-sm sm:min-h-0 sm:min-w-0 sm:justify-start cursor-pointer hover:text-zinc-50"
            >
              {brandLink.label}
            </Link>
          )}
        </div>
        {/* Right: Simulate + Docs (and subtitle) — pushed to extreme right on mobile */}
        <div className="ml-auto flex min-w-0 flex-shrink-0 items-center gap-2 sm:gap-6">
          {navLinks.map(({ href, label }) => {
            const isActive = activeHref === href;
            return (
              <Link
                key={href + label}
                href={href}
                className={
                  'min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-sm sm:min-h-0 sm:min-w-0 sm:justify-start ' +
                  (isActive
                    ? 'cursor-pointer text-emerald-600 hover:text-emerald-500'
                    : 'cursor-pointer text-zinc-500 hover:text-zinc-400')
                }
              >
                {label}
              </Link>
            );
          })}
          {subtitle && <span className="hidden text-xs text-zinc-600 sm:inline-block sm:truncate sm:max-w-[240px] md:max-w-none">{subtitle}</span>}
        </div>
      </div>
    </header>
  );
}
