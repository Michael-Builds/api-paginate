import type { PaginateOptions, PaginatedResult, PaginateLinks } from './types';
import { validatePaginateInputs } from './validate';

export { PaginatorError } from './validate';

/**
 * Paginate an array of data with Laravel-style meta and links.
 * Validates inputs and throws PaginatorError on invalid data.
 */
export function paginate<T>(data: T[], options?: PaginateOptions): PaginatedResult<T> {
  const { data: arr, page, per_page, baseUrl, pageParam } = validatePaginateInputs(data, options);

  const total = arr.length;
  const totalPages = total === 0 ? 1 : Math.ceil(total / per_page);
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * per_page;
  const end = start + per_page;
  const pageData = arr.slice(start, end);

  const meta = {
    current_page: currentPage,
    per_page,
    total,
    total_pages: totalPages,
    has_next: currentPage < totalPages,
    has_prev: currentPage > 1,
    from: pageData.length > 0 ? start + 1 : null,
    to: pageData.length > 0 ? Math.min(end, total) : null,
  };

  const links = buildLinks(baseUrl, pageParam, meta);

  return { data: pageData, meta, links };
}

/** Block dangerous URL schemes to prevent XSS when links are used in href */
const UNSAFE_URL_PREFIX = /^(javascript|data|vbscript):/i;

function buildLinks(
  baseUrl: string,
  param: string,
  meta: { current_page: number; total_pages: number }
): PaginateLinks {
  if (!baseUrl || UNSAFE_URL_PREFIX.test(baseUrl)) {
    return { first: null, prev: null, next: null, last: null };
  }

  const sep = baseUrl.includes('?') ? '&' : '?';
  const pageNum = (n: number) => String(n);

  return {
    first: meta.total_pages > 0 ? `${baseUrl}${sep}${encodeURIComponent(param)}=1` : null,
    prev: meta.current_page > 1
      ? `${baseUrl}${sep}${encodeURIComponent(param)}=${pageNum(meta.current_page - 1)}`
      : null,
    next: meta.current_page < meta.total_pages
      ? `${baseUrl}${sep}${encodeURIComponent(param)}=${pageNum(meta.current_page + 1)}`
      : null,
    last: meta.total_pages > 0
      ? `${baseUrl}${sep}${encodeURIComponent(param)}=${pageNum(meta.total_pages)}`
      : null,
  };
}
