#!/usr/bin/env node
/**
 * Generates large JSON fixtures for different ORM styles.
 * Run: node scripts/generate-fixtures.js
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '../data/fixtures');
fs.mkdirSync(OUT_DIR, { recursive: true });

const NAMES = ['Alice', 'Bob', 'Carol', 'Dave', 'Eve', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack', 'Kate', 'Leo', 'Mia', 'Noah', 'Olivia', 'Paul', 'Quinn', 'Rose', 'Sam', 'Tina', 'Uma', 'Victor', 'Wendy', 'Xavier', 'Yara', 'Zach'];
const PRODUCTS = ['Widget', 'Gadget', 'Gizmo', 'Contraption', 'Doohickey', 'Thingamajig', 'Whatsit', 'Doodad', 'Device', 'Tool'];
const STATUSES = ['pending', 'shipped', 'delivered', 'cancelled', 'processing'];
const ROLES = ['admin', 'editor', 'viewer', 'guest', 'moderator'];
const TAGS = ['news', 'tech', 'tutorial', 'guide', 'update', 'release'];

function objectId() {
  return '507f1f77bcf86cd7' + String(Math.floor(Math.random() * 1e9)).padStart(9, '0');
}

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// Mongoose-style: 800 users
const mongooseUsers = Array.from({ length: 800 }, (_, i) => ({
  _id: objectId(),
  name: NAMES[i % NAMES.length] + (i > 25 ? ` ${Math.floor(i / 26) + 1}` : ''),
  email: `user${i + 1}@example.com`,
  role: rand(ROLES),
  createdAt: new Date(2024, 0, (i % 28) + 1).toISOString(),
  __v: 0,
}));

// Prisma-style: 600 products
const prismaProducts = Array.from({ length: 600 }, (_, i) => ({
  id: i + 1,
  name: `${rand(PRODUCTS)} ${String.fromCharCode(65 + (i % 26))} ${Math.floor(i / 26) + 1}`,
  price: parseFloat((Math.random() * 500 + 5).toFixed(2)),
  sku: `SKU-${String(i + 1).padStart(6, '0')}`,
  createdAt: new Date(2024, (i % 12), (i % 28) + 1).toISOString(),
  inStock: Math.random() > 0.2,
}));

// Sequelize/TypeORM: 750 posts
const sequelizePosts = Array.from({ length: 750 }, (_, i) => ({
  id: i + 1,
  user_id: randInt(1, 100),
  title: `Post ${i + 1}: ${rand(TAGS)} update`,
  body: `Content for post ${i + 1}. Lorem ipsum dolor sit amet.`,
  status: rand(['draft', 'published', 'archived']),
  created_at: new Date(2024, (i % 12), (i % 28) + 1).toISOString(),
  updated_at: new Date(2024, (i % 12), (i % 28) + 1).toISOString(),
}));

// Raw SQL / Knex: 1000 orders
const rawSqlOrders = Array.from({ length: 1000 }, (_, i) => ({
  order_id: i + 1,
  customer_id: randInt(1, 200),
  customer_name: `Customer ${randInt(1, 500)}`,
  total: parseFloat((Math.random() * 500 + 10).toFixed(2)),
  status: rand(STATUSES),
  created_at: new Date(2024, (i % 12), (i % 28) + 1).toISOString().slice(0, 10),
}));

// JSON API style: 500 mixed items
const jsonApiItems = Array.from({ length: 500 }, (_, i) => {
  const types = ['article', 'comment', 'user', 'product', 'post'];
  const type = types[i % 5];
  return {
    id: `${type[0]}${i + 1}`,
    type,
    attributes: type === 'article' ? { title: `Article ${i + 1}`, tags: [rand(TAGS), rand(TAGS)] }
      : type === 'comment' ? { body: `Comment ${i + 1}`, author: rand(NAMES) }
      : type === 'user' ? { name: `User ${i + 1}`, roles: [rand(ROLES)] }
      : type === 'product' ? { name: `Product ${i + 1}`, sku: `SKU-${i + 1}` }
      : { title: `Post ${i + 1}`, published: Math.random() > 0.3 },
  };
});

// Write individual files
fs.writeFileSync(path.join(OUT_DIR, 'mongoose-users.json'), JSON.stringify(mongooseUsers, null, 0));
fs.writeFileSync(path.join(OUT_DIR, 'prisma-products.json'), JSON.stringify(prismaProducts, null, 0));
fs.writeFileSync(path.join(OUT_DIR, 'sequelize-posts.json'), JSON.stringify(sequelizePosts, null, 0));
fs.writeFileSync(path.join(OUT_DIR, 'raw-orders.json'), JSON.stringify(rawSqlOrders, null, 0));
fs.writeFileSync(path.join(OUT_DIR, 'jsonapi-items.json'), JSON.stringify(jsonApiItems, null, 0));

// Combined index for easy access
const index = {
  mongoose: { users: mongooseUsers.length },
  prisma: { products: prismaProducts.length },
  sequelize: { posts: sequelizePosts.length },
  rawSql: { orders: rawSqlOrders.length },
  jsonApi: { items: jsonApiItems.length },
  total: mongooseUsers.length + prismaProducts.length + jsonApiItems.length + sequelizePosts.length + rawSqlOrders.length,
};
fs.writeFileSync(path.join(OUT_DIR, 'index.json'), JSON.stringify(index, null, 2));

console.log('Generated fixtures:', OUT_DIR);
console.log('  mongoose-users.json:', mongooseUsers.length, 'records');
console.log('  prisma-products.json:', prismaProducts.length, 'records');
console.log('  sequelize-posts.json:', sequelizePosts.length, 'records');
console.log('  raw-orders.json:', rawSqlOrders.length, 'records');
console.log('  jsonapi-items.json:', jsonApiItems.length, 'records');
console.log('  Total:', index.total, 'records');
