import type { PaginateOptions } from './types';

export interface PaginatorConfig {
  /** Application base URL (origin), e.g. https://myserver.com or http://localhost:3000 */
  baseUrl?: string;
  /** Default route, e.g. /api (used when paginate is called without route) */
  route?: string;
  /** @deprecated Use route instead */
  path?: string;
  /** Default page param name */
  pageParam?: string;
  /** Default per_page */
  per_page?: number;
  /** @deprecated Use per_page instead */
  perPage?: number;
}

let config: PaginatorConfig = {};

/**
 * Configure default options once. These are used when not overridden per-call.
 * Call at app startup, e.g. configure({ baseUrl: process.env.NEXT_PUBLIC_BASE_URL })
 */
export function configure(options: PaginatorConfig): void {
  config = { ...config, ...options };
}

/**
 * Get current config (for testing or inspection)
 */
export function getConfig(): Readonly<PaginatorConfig> {
  return { ...config };
}

/**
 * Reset config (mainly for testing)
 */
export function resetConfig(): void {
  config = {};
}

function joinBaseAndPath(base: string, path: string): string {
  const b = base.replace(/\/+$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${b}${p}`;
}

/**
 * Resolve effective base URL for link generation.
 * Priority: options.baseUrl > options.path + config.baseUrl > options.path + window.origin (browser) > options.path > config.baseUrl + config.path
 */
export function resolveBaseUrl(options: PaginateOptions): string {
  const opts = options ?? {};

  // Explicit baseUrl: use as-is
  if (typeof opts.baseUrl === 'string' && opts.baseUrl.trim()) {
    return opts.baseUrl.trim();
  }

  const path = (typeof opts.route === 'string' ? opts.route : opts.path) ?? '';
  const pathTrimmed = typeof path === 'string' ? path.trim() : '';

  // route/path + configured baseUrl: combine
  if (pathTrimmed && config.baseUrl) {
    return joinBaseAndPath(config.baseUrl.trim(), pathTrimmed);
  }

  // route/path + auto-detected origin (browser)
  if (pathTrimmed && typeof window !== 'undefined' && window?.location?.origin) {
    return joinBaseAndPath(window.location.origin, pathTrimmed);
  }

  // route/path alone (relative links)
  if (pathTrimmed) return pathTrimmed;

  // config.baseUrl + config.route (or path)
  const configRoute = config.route ?? config.path;
  if (config.baseUrl && configRoute) {
    return joinBaseAndPath(config.baseUrl.trim(), configRoute.trim());
  }

  return config.baseUrl?.trim() ?? '';
}
