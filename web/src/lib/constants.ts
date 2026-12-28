export const SOURCE_OPTIONS = [
  { value: 'fixture', label: 'fixture' },
  { value: 'csv', label: 'csv' },
] as const;

export const FIXTURES = [
  { value: 'mongoose-users', label: 'mongoose-users (800)' },
  { value: 'prisma-products', label: 'prisma-products (600)' },
  { value: 'sequelize-posts', label: 'sequelize-posts (750)' },
  { value: 'raw-orders', label: 'raw-orders (1000)' },
  { value: 'jsonapi-items', label: 'jsonapi-items (500)' },
] as const;

export const FIXTURE_ROUTES: Record<string, string> = {
  'mongoose-users': '/users',
  'prisma-products': '/products',
  'sequelize-posts': '/posts',
  'raw-orders': '/orders',
  'jsonapi-items': '/items',
};

export const FIXTURE_SCHEMAS: Record<string, { orm: string; sample: string }> = {
  'mongoose-users': {
    orm: 'Mongoose',
    sample: `{ _id, name, email, role, createdAt, __v }`,
  },
  'prisma-products': {
    orm: 'Prisma',
    sample: `{ id, name, price, sku, createdAt, inStock }`,
  },
  'sequelize-posts': {
    orm: 'Sequelize / TypeORM',
    sample: `{ id, user_id, title, body, status, created_at, updated_at }`,
  },
  'raw-orders': {
    orm: 'Raw SQL / Knex',
    sample: `{ order_id, customer_id, customer_name, total, status, created_at }`,
  },
  'jsonapi-items': {
    orm: 'JSON API',
    sample: `{ id, type, attributes: { ... } }`,
  },
};
