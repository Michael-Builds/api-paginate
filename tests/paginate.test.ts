import { describe, it, expect } from 'vitest';
import { paginate } from '../src/paginate';

describe('paginate', () => {
  const data = Array.from({ length: 100 }, (_, i) => ({ id: i + 1 }));

  it('paginates with defaults', () => {
    const result = paginate(data);
    expect(result.data).toHaveLength(15);
    expect(result.meta.current_page).toBe(1);
    expect(result.meta.per_page).toBe(15);
    expect(result.meta.total).toBe(100);
    expect(result.meta.total_pages).toBe(7);
    expect(result.meta.has_next).toBe(true);
    expect(result.meta.has_prev).toBe(false);
    expect(result.meta.from).toBe(1);
    expect(result.meta.to).toBe(15);
  });

  it('paginates page 2 with perPage 10', () => {
    const result = paginate(data, { current_page: 2, per_page: 10 });
    expect(result.data).toHaveLength(10);
    expect(result.data[0].id).toBe(11);
    expect(result.meta.current_page).toBe(2);
    expect(result.meta.from).toBe(11);
    expect(result.meta.to).toBe(20);
  });

  it('handles empty array', () => {
    const result = paginate([]);
    expect(result.data).toEqual([]);
    expect(result.meta.total).toBe(0);
    expect(result.meta.total_pages).toBe(1);
    expect(result.meta.from).toBeNull();
    expect(result.meta.to).toBeNull();
  });

  it('clamps page to valid range', () => {
    const result = paginate(data, { current_page: 99, per_page: 10 });
    expect(result.meta.current_page).toBe(10);
    expect(result.data).toHaveLength(10);
  });

  it('generates links when baseUrl provided', () => {
    const result = paginate(data, {
      current_page: 2,
      per_page: 10,
      baseUrl: 'https://api.example.com/users',
    });
    expect(result.links.first).toBe('https://api.example.com/users?page=1');
    expect(result.links.prev).toBe('https://api.example.com/users?page=1');
    expect(result.links.next).toBe('https://api.example.com/users?page=3');
    expect(result.links.last).toBe('https://api.example.com/users?page=10');
  });

  it('appends to existing query params', () => {
    const result = paginate(data, {
      current_page: 2,
      baseUrl: 'https://api.example.com/users?sort=name',
    });
    expect(result.links.next).toContain('sort=name');
  });

  it('generates links from path (relative) when baseUrl not set', () => {
    const result = paginate(data, { current_page: 2, per_page: 10, route: '/api/users' });
    expect(result.links.first).toBe('/api/users?page=1');
    expect(result.links.prev).toBe('/api/users?page=1');
    expect(result.links.next).toBe('/api/users?page=3');
    expect(result.links.last).toBe('/api/users?page=10');
  });
});
