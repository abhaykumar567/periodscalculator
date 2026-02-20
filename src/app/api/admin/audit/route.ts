import { NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function GET(){return NextResponse.json(await prisma.auditLog.findMany({orderBy:{createdAt:'desc'},take:100}))}
