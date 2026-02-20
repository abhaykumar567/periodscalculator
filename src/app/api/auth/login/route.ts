import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { createAdminToken, setAdminCookie } from '@/lib/auth';
import { loginSchema } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || 'local';
  if (!rateLimit(ip)) return NextResponse.json({ error: 'Too many attempts' }, { status: 429 });
  const data = loginSchema.safeParse(await req.json());
  if (!data.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  const admin = await prisma.adminUser.findUnique({ where: { email: data.data.email } });
  if (!admin) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  const ok = await bcrypt.compare(data.data.password, admin.passwordHash);
  if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  const token = createAdminToken({ id: admin.id, email: admin.email });
  setAdminCookie(token);
  return NextResponse.json({ ok: true });
}
