import type { PaginateRequest } from './types';
import type { PaginatedResult } from './types';
import { paginate } from './paginate';

export interface PaginateFromRequestOptions {
  /** Route/path for links (defaults to request path) */
  route?: string;
  /** Items per page (default: 15); use per_page instead of deprecated perPage */
  per_page?: number;
  /** @deprecated Use per_page instead */
  perPage?: number;
  /** Query param name for page (default: 'page') */
  pageParam?: string;
}

/**
 * Paginate data for a backend response. Use in controllers: res.json(paginateFromRequest(req, data))
 *
 * Extracts page from req.query, builds baseUrl from req, and returns { data, meta, links }
 * ready for res.json() or Response.json().
 *
 * @example
 * // Express
 * app.get('/users', async (req, res) => {
 *   const users = await User.find().lean();
 *   res.json(paginateFromRequest(req, users, { per_page: 15 }));
 * });
 */
export function paginateFromRequest<T>(
  request: PaginateRequest,
  data: T[],
  options: PaginateFromRequestOptions = {}
): PaginatedResult<T> {
  const req = request;
  const pageParam = options.pageParam ?? 'page';

  const pageStr = req.query?.[pageParam];
  const page = Array.isArray(pageStr)
    ? Math.max(1, parseInt(pageStr[0] ?? '1', 10) || 1)
    : Math.max(1, parseInt(String(pageStr ?? '1'), 10) || 1);

  const protocol = req.protocol ?? 'http';
  const host = req.get?.('host') ?? '';
  const pathname = (req.originalUrl ?? req.path ?? '/').split('?')[0];
  const baseUrl = host ? `${protocol}://${host}${pathname}` : '';

  return paginate(data, {
    current_page: page,
    per_page: options.per_page ?? options.perPage ?? 15,
    baseUrl: baseUrl || undefined,
    route: baseUrl ? undefined : (options.route ?? pathname),
    pageParam,
  });
}
