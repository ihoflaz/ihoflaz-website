import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { getResource } from '@/lib/resources';

type Params = { params: Promise<{ resource: string; id: string }> };

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  const { resource, id } = await params;
  const def = getResource(resource);
  const numId = parseInt(id, 10);
  if (!def || Number.isNaN(numId)) {
    return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  const parsed = def.schema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Doğrulama hatası', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const updated = await (def.delegate() as any).update({
      where: { id: numId },
      data: parsed.data
    });
    revalidatePath('/', 'layout');
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Güncellenemedi' }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  const { resource, id } = await params;
  const def = getResource(resource);
  const numId = parseInt(id, 10);
  if (!def || Number.isNaN(numId)) {
    return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 });
  }

  try {
    await (def.delegate() as any).delete({ where: { id: numId } });
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Silinemedi' }, { status: 400 });
  }
}
