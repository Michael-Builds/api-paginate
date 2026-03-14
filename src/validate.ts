import type { PaginateOptions } from './types';
import { resolveBaseUrl } from './config';

/** Max perPage to avoid accidental DoS on very large arrays */
export const MAX_PER_PAGE = 10_000;

/** Safe pattern for query param names: alphanumeric + underscore only (prevents injection) */
const SAFE_PARAM_REGEX = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

/** Custom error for paginator validation failures */
export class PaginatorError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PaginatorError';
    Object.setPrototypeOf(this, PaginatorError.prototype);
  }
}

/**
 * Ensures value is a finite positive integer, clamped to [min, max].
 * Handles NaN, Infinity, negatives, floats.
 */
export function toSafeInt(value: unknown, defaults: { min: number; max: number; fallback: number }): number {
  if (value === undefined || value === null) return defaults.fallback;
  const n = typeof value === 'number' ? value : parseInt(String(value), 10);
  if (!Number.isFinite(n) || n < defaults.min) return defaults.min;
  if (n > defaults.max) return defaults.max;
  return Math.floor(n);
}

/**
 * Validates and normalizes paginate inputs. Throws PaginatorError on invalid data.
 */
export function validatePaginateInputs<T>(data: T[] | null | undefined, options: PaginateOptions | null | undefined): {
  data: T[];
  page: number;
  per_page: number;
  baseUrl: string;
  pageParam: string;
} {
  // --- data ---
  if (data === null || data === undefined) {
    throw new PaginatorError('paginate(data, options): data is required and must be an array');
  }
  if (!Array.isArray(data)) {
    throw new PaginatorError(
      `paginate(data, options): data must be an array, got ${typeof data}`
    );
  }

  const opts = options ?? {};

  // --- current_page (page deprecated) ---
  const page = toSafeInt(opts.current_page , { min: 1, max: Number.MAX_SAFE_INTEGER, fallback: 1 });

  // --- per_page (perPage deprecated) ---
  const per_page = toSafeInt(opts.per_page, { min: 1, max: MAX_PER_PAGE, fallback: 15 });

  // --- baseUrl / path (uses configured baseUrl + path or auto-detects in browser) ---
  const baseUrl = resolveBaseUrl(opts);

  // --- pageParam (security: prevent query injection) ---
  const rawParam = opts.pageParam ?? 'page';
  const param = typeof rawParam === 'string' ? rawParam.trim() : 'page';
  if (!param) {
    throw new PaginatorError('paginate: pageParam cannot be empty');
  }
  if (!SAFE_PARAM_REGEX.test(param)) {
    throw new PaginatorError(
      `paginate: pageParam must be a safe query param name (letters, numbers, underscore), got "${param}"`
    );
  }

  return {
    data,
    page,
    per_page,
    baseUrl,
    pageParam: param,
  };
}
