'use client';

/**
 * Animated background for Simulate and Docs pages. Uses violet/cyan accents
 * and a grid pattern for a distinct look from the home page.
 */
export function AnimatedBackgroundPages() {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden" aria-hidden>
      {/* Base gradients - violet/cyan tint */}
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="pages-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="pages-grad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.04" />
          </linearGradient>
          <pattern
            id="pages-grid"
            x="0"
            y="0"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(139,92,246,0.12)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pages-grad1)" />
        <rect width="100%" height="100%" fill="url(#pages-grad2)" opacity="0.9" />
        <rect width="100%" height="100%" fill="url(#pages-grid)" className="animate-bg-dots" />
      </svg>

      {/* Soft diagonal bands */}
      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="pages-band" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0 L100 0 L100 40 L0 60 Z" fill="url(#pages-band)" className="animate-bg-flow" />
        <path d="M0 40 L100 60 L100 100 L0 100 Z" fill="url(#pages-band)" opacity="0.7" className="animate-bg-flow-2" />
      </svg>
    </div>
  );
}
