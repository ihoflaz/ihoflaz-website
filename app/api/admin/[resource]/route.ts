import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { getResource } from '@/lib/resources';

type Params = { params: Promise<{ resource: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  const { resource } = await params;
  const def = getResource(resource);
  if (!def) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 });

  const items = await (def.delegate() as any).findMany({
    orderBy: { order: 'asc' }
  });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest, { params }: Params) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  const { resource } = await params;
  const def = getResource(resource);
  if (!def) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 });

  const body = await req.json().catch(() => null);
  const parsed = def.schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Doğrulama hatası', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const created = await (def.delegate() as any).create({ data: parsed.data });
    revalidatePath('/', 'layout');
    return NextResponse.json(created, { status: 201 });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.code === 'P2002' ? 'Bu slug zaten kullanılıyor' : 'Kayıt oluşturulamadı' },
      { status: 400 }
    );
  }
}
