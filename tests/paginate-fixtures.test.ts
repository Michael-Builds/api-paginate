import { describe, it, expect } from 'vitest';
import { paginate } from '../src/paginate';
import {
  mongooseUsers,
  prismaProducts,
  sequelizePosts,
  rawSqlOrders,
  jsonApiItems,
  emptyArray,
  singleItem,
  primitives,
} from './fixtures/sample-data';

describe('paginate with ORM-style fixtures', () => {
  it('handles Mongoose-style documents', () => {
    const result = paginate(mongooseUsers, { current_page: 1, per_page: 5 });
    expect(result.data).toHaveLength(5);
    expect(result.data[0]).toHaveProperty('_id');
    expect(result.data[0]).toHaveProperty('__v');
    expect(result.data[0].name).toBe('Alice');
    expect(result.meta.total).toBe(20);
    expect(result.meta.total_pages).toBe(4);
  });

  it('handles Prisma-style objects with Date values', () => {
    const result = paginate(prismaProducts, { current_page: 2, per_page: 4 });
    expect(result.data).toHaveLength(4);
    expect(result.data[0].id).toBe(5);
    expect(result.data[0].createdAt).toBeInstanceOf(Date);
    expect(result.meta.from).toBe(5);
    expect(result.meta.to).toBe(8);
  });

  it('handles Sequelize/TypeORM snake_case rows', () => {
    const result = paginate(sequelizePosts, { per_page: 3 });
    expect(result.data).toHaveLength(3);
    expect(result.data[0]).toHaveProperty('user_id');
    expect(result.data[0]).toHaveProperty('created_at');
    expect(result.meta.total).toBe(8);
  });

  it('handles raw SQL / Knex flat rows', () => {
    const result = paginate(rawSqlOrders, { current_page: 4, per_page: 10 });
    expect(result.data).toHaveLength(5); // 35 total, page 4 = items 31-35
    expect(result.data[0]).toHaveProperty('order_id');
    expect(result.data[0]).toHaveProperty('status');
    expect(result.meta.total_pages).toBe(4);
  });

  it('handles JSON API-style nested objects', () => {
    const result = paginate(jsonApiItems, { current_page: 1, per_page: 4 });
    expect(result.data).toHaveLength(4);
    expect(result.data[0]).toHaveProperty('attributes');
    expect(result.data[0].attributes).toHaveProperty('tags');
    expect(result.meta.total).toBe(10);
  });

  it('handles empty array', () => {
    const result = paginate(emptyArray);
    expect(result.data).toEqual([]);
    expect(result.meta.total).toBe(0);
    expect(result.meta.from).toBeNull();
    expect(result.meta.to).toBeNull();
  });

  it('handles single item', () => {
    const result = paginate(singleItem);
    expect(result.data).toHaveLength(1);
    expect(result.data[0].name).toBe('Only One');
    expect(result.meta.total_pages).toBe(1);
    expect(result.meta.has_next).toBe(false);
    expect(result.meta.has_prev).toBe(false);
  });

  it('handles array of primitives and mixed types', () => {
    const result = paginate(primitives, { per_page: 3 });
    expect(result.data).toHaveLength(3);
    expect(result.data[0]).toBe(1);
    expect(result.data[1]).toBe('two');
    expect(result.data[2]).toBe(true);
  });

  it('generates links for Mongoose data with baseUrl', () => {
    const result = paginate(mongooseUsers, {
      current_page: 2,
      per_page: 5,
      baseUrl: 'https://api.example.com/users',
    });
    expect(result.links.prev).toBe('https://api.example.com/users?page=1');
    expect(result.links.next).toBe('https://api.example.com/users?page=3');
  });
});
