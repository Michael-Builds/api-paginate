'use client';

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden" aria-hidden>
      {/* Gradient mesh base */}
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bg-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="bg-grad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.03" />
          </linearGradient>
          <pattern
            id="bg-dots"
            x="0"
            y="0"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="24" cy="24" r="1.5" fill="#10b981" fillOpacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-grad1)" className="animate-bg-flow" />
        <rect width="100%" height="100%" fill="url(#bg-grad2)" opacity="0.9" />
        <rect width="100%" height="100%" fill="url(#bg-dots)" className="animate-bg-dots" />
      </svg>

      {/* Flowing wave shapes */}
      <svg
        className="absolute inset-0 h-full w-full animate-bg-flow"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="30%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#10b981" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 15 Q 20 35, 40 20 T 80 30 T 100 18 L 100 100 L 0 100 Z"
          fill="url(#wave-grad)"
        />
        <path
          d="M0 55 Q 35 35, 55 50 T 100 42 L 100 100 L 0 100 Z"
          fill="url(#wave-grad)"
          opacity="0.8"
        />
        <path
          d="M0 85 Q 25 65, 50 80 T 100 70 L 100 100 L 0 100 Z"
          fill="url(#wave-grad)"
          opacity="0.6"
          className="animate-bg-flow-2"
        />
      </svg>

      {/* Floating page-like rectangles */}
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="page-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect
          x="8%"
          y="18%"
          width="180"
          height="130"
          rx="6"
          fill="url(#page-fill)"
          transform="rotate(-5 98 83)"
          className="animate-bg-float"
        />
        <rect
          x="68%"
          y="22%"
          width="170"
          height="115"
          rx="6"
          fill="url(#page-fill)"
          transform="rotate(6 766.5 79.5)"
          className="animate-bg-float-delayed"
        />
        <rect
          x="78%"
          y="58%"
          width="150"
          height="95"
          rx="6"
          fill="url(#page-fill)"
          transform="rotate(-3 853 105.5)"
          className="animate-bg-float"
          style={{ animationDelay: '1s' }}
        />
      </svg>
    </div>
  );
}
