import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const FIXTURES = ['mongoose-users', 'prisma-products', 'sequelize-posts', 'raw-orders', 'jsonapi-items'];

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  if (!FIXTURES.includes(name)) {
    return NextResponse.json({ error: 'Fixture not found' }, { status: 404 });
  }
  const filePath = path.join(process.cwd(), '..', 'data', 'fixtures', `${name}.json`);
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to load fixture' }, { status: 500 });
  }
}
