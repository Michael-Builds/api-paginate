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

  const linkClass = (isBrand: boolean, isActive: boolean) =>
    'min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-sm md:min-h-0 md:min-w-0 md:justify-start ' +
    (isActive
      ? 'cursor-pointer text-emerald-600 hover:text-emerald-500'
      : isBrand
        ? 'cursor-pointer font-semibold text-zinc-100 hover:text-zinc-50'
        : 'cursor-pointer text-zinc-500 hover:text-zinc-400');

  return (
    <header
      className={`${glass ? glassClasses : defaultClasses} ${className}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden">
        {/* Mobile: brand left only. Md+: all links left (original layout) */}
        <div className="flex shrink-0 items-center gap-2 md:min-w-0 md:flex-1 md:gap-6">
          {brandLink && (
            <Link
              href={brandLink.href}
              className={`${linkClass(true, false)} md:flex`}
            >
              {brandLink.label}
            </Link>
          )}
          {/* Nav links: on mobile show in right group below; on md+ show here with brand */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map(({ href, label }) => {
              const isActive = activeHref === href;
              return (
                <Link key={href + label} href={href} className={linkClass(false, isActive)}>
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
        {/* Mobile: Simulate + Docs (and subtitle) on extreme right. Md+: subtitle only (original) */}
        <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-6">
          <div className="flex items-center gap-2 md:hidden">
            {navLinks.map(({ href, label }) => {
              const isActive = activeHref === href;
              return (
                <Link key={href + label} href={href} className={linkClass(false, isActive)}>
                  {label}
                </Link>
              );
            })}
          </div>
          {subtitle && <span className="hidden shrink-0 text-xs text-zinc-600 md:inline-block md:truncate md:max-w-[240px] lg:max-w-none">{subtitle}</span>}
        </div>
      </div>
    </header>
  );
}
