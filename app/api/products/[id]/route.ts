import { DUMMY_PRODUCTS } from '@/lib/seed-data';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = DUMMY_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return Response.json({ error: 'Product not found' }, { status: 404 });
  }

  return Response.json(product);
}
