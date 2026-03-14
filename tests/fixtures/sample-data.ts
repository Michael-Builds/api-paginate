/**
 * Sample data mimicking outputs from different ORMs and data sets.
 * Used to verify paginator works with various shapes and sources.
 */

/** Mongoose-style: documents with _id, __v, nested objects */
export const mongooseUsers = [
  { _id: '507f1f77bcf86cd799439011', name: 'Alice', email: 'alice@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439012', name: 'Bob', email: 'bob@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439013', name: 'Carol', email: 'carol@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439014', name: 'Dave', email: 'dave@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439015', name: 'Eve', email: 'eve@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439016', name: 'Frank', email: 'frank@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439017', name: 'Grace', email: 'grace@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439018', name: 'Henry', email: 'henry@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439019', name: 'Ivy', email: 'ivy@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439020', name: 'Jack', email: 'jack@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439021', name: 'Kate', email: 'kate@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439022', name: 'Leo', email: 'leo@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439023', name: 'Mia', email: 'mia@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439024', name: 'Noah', email: 'noah@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439025', name: 'Olivia', email: 'olivia@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439026', name: 'Paul', email: 'paul@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439027', name: 'Quinn', email: 'quinn@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439028', name: 'Rose', email: 'rose@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439029', name: 'Sam', email: 'sam@example.com', __v: 0 },
  { _id: '507f1f77bcf86cd799439030', name: 'Tina', email: 'tina@example.com', __v: 0 },
];

/** Prisma-style: camelCase, id as number */
export const prismaProducts = [
  { id: 1, name: 'Widget A', price: 9.99, createdAt: new Date('2024-01-01') },
  { id: 2, name: 'Widget B', price: 19.99, createdAt: new Date('2024-01-02') },
  { id: 3, name: 'Widget C', price: 29.99, createdAt: new Date('2024-01-03') },
  { id: 4, name: 'Gadget X', price: 49.99, createdAt: new Date('2024-01-04') },
  { id: 5, name: 'Gadget Y', price: 99.99, createdAt: new Date('2024-01-05') },
  { id: 6, name: 'Gizmo 1', price: 14.99, createdAt: new Date('2024-01-06') },
  { id: 7, name: 'Gizmo 2', price: 24.99, createdAt: new Date('2024-01-07') },
  { id: 8, name: 'Thingamajig', price: 5.99, createdAt: new Date('2024-01-08') },
  { id: 9, name: 'Doohickey', price: 12.49, createdAt: new Date('2024-01-09') },
  { id: 10, name: 'Whatsit', price: 39.99, createdAt: new Date('2024-01-10') },
  { id: 11, name: 'Contraption', price: 149.99, createdAt: new Date('2024-01-11') },
  { id: 12, name: 'Doodad', price: 7.99, createdAt: new Date('2024-01-12') },
];

/** Sequelize/TypeORM-style: snake_case columns */
export const sequelizePosts = [
  { id: 1, user_id: 1, title: 'First Post', body: 'Hello world', created_at: '2024-01-01T00:00:00Z' },
  { id: 2, user_id: 1, title: 'Second Post', body: 'Another day', created_at: '2024-01-02T00:00:00Z' },
  { id: 3, user_id: 2, title: 'Third Post', body: 'Getting started', created_at: '2024-01-03T00:00:00Z' },
  { id: 4, user_id: 2, title: 'Fourth Post', body: 'Deep dive', created_at: '2024-01-04T00:00:00Z' },
  { id: 5, user_id: 3, title: 'Fifth Post', body: 'Best practices', created_at: '2024-01-05T00:00:00Z' },
  { id: 6, user_id: 3, title: 'Sixth Post', body: 'Final thoughts', created_at: '2024-01-06T00:00:00Z' },
  { id: 7, user_id: 4, title: 'Seventh Post', body: 'Recap', created_at: '2024-01-07T00:00:00Z' },
  { id: 8, user_id: 5, title: 'Eighth Post', body: 'Conclusion', created_at: '2024-01-08T00:00:00Z' },
];

/** Raw SQL / Knex: simple flat rows */
export const rawSqlOrders = Array.from({ length: 35 }, (_, i) => ({
  order_id: i + 1,
  customer: `Customer ${i + 1}`,
  total: Math.round((Math.random() * 200 + 10) * 100) / 100,
  status: ['pending', 'shipped', 'delivered'][i % 3],
}));

/** Mixed / JSON API: nested objects, arrays in values */
export const jsonApiItems = [
  { id: 'a1', type: 'article', attributes: { title: 'Article 1', tags: ['news', 'tech'] } },
  { id: 'a2', type: 'article', attributes: { title: 'Article 2', tags: ['tutorial'] } },
  { id: 'a3', type: 'article', attributes: { title: 'Article 3', tags: ['news'] } },
  { id: 'c1', type: 'comment', attributes: { body: 'Great post!', author: 'Alice' } },
  { id: 'c2', type: 'comment', attributes: { body: 'Thanks!', author: 'Bob' } },
  { id: 'u1', type: 'user', attributes: { name: 'User 1', roles: ['admin', 'editor'] } },
  { id: 'u2', type: 'user', attributes: { name: 'User 2', roles: ['viewer'] } },
  { id: 'u3', type: 'user', attributes: { name: 'User 3', roles: [] } },
  { id: 'p1', type: 'product', attributes: { name: 'Product 1', sku: 'SKU-001' } },
  { id: 'p2', type: 'product', attributes: { name: 'Product 2', sku: 'SKU-002' } },
];

/** Edge cases */
export const emptyArray: unknown[] = [];

export const singleItem = [{ id: 1, name: 'Only One' }];

export const primitives = [1, 'two', true, null, undefined, { key: 'val' }, [1, 2, 3]];
