export interface PaginateOptions {
  current_page?: number;
  per_page?: number;
  baseUrl?: string;
  route?: string;
  pageParam?: string;
}

export interface PaginateMeta {
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
  from: number | null;
  to: number | null;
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
