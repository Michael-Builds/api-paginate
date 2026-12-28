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
  return (
    <header
      className={`${glass ? glassClasses : defaultClasses} ${className}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-6">
          {links.map(({ href, label }) => {
            const isBrand = href === '/' && label.toLowerCase() === 'paginator';
            const isActive = activeHref === href;
            return (
              <Link
                key={href + label}
                href={href}
                className={
                  isActive
                    ? 'cursor-pointer text-emerald-600 hover:text-emerald-500'
                    : isBrand
                      ? 'cursor-pointer font-semibold text-zinc-100'
                      : 'cursor-pointer text-zinc-500 hover:text-zinc-400'
                }
              >
                {label}
              </Link>
            );
          })}
        </div>
        {subtitle && <span className="text-xs text-zinc-600">{subtitle}</span>}
      </div>
    </header>
  );
}
