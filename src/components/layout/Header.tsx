import Link from 'next/link';

export type NavLink = { href: string; label: string };

type HeaderProps = {
  links: NavLink[];
  activeHref?: string;
  subtitle?: string;
  className?: string;
};

export function Header({ links, activeHref, subtitle, className = '' }: HeaderProps) {
  return (
    <header
      className={`border-b border-zinc-800 bg-zinc-950/80 px-4 py-6 ${className}`}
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
