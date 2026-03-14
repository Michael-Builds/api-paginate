export interface PaginateOptions {
  /** Current page (1-based); use this instead of deprecated page */
  current_page?: number;
  /** Items per page; use this instead of deprecated perPage */
  per_page?: number;

  /** Base URL for link generation; if omitted, uses configured baseUrl or auto-detects in browser */
  baseUrl?: string;
  /** Route/path for links (e.g. '/api/users'). Combines with configured baseUrl or window.origin. */
  route?: string;
  /** @deprecated Use route instead. Path for link generation. */
  path?: string;
  /** Query param name for page (default: 'page') */
  pageParam?: string;
}

export interface PaginateMeta {
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
  from: number | null;  // 1-based index of first item, or null if empty
  to: number | null;    // 1-based index of last item, or null if empty
}

export interface PaginateLinks {
  first: string | null;
  prev: string | null;
  next: string | null;
  last: string | null;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginateMeta;
  links: PaginateLinks;
}

/** Express-style request (subset needed for paginateFromRequest) */
export interface PaginateRequest {
  query?: Record<string, string | string[] | undefined>;
  protocol?: string;
  get?: (name: string) => string | undefined;
  path?: string;
  originalUrl?: string;
}
