import { NextRequest, NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function POST(req:NextRequest){const b=await req.json();const r=await prisma.siteSettings.upsert({where:{id:'singleton'},update:b,create:{id:'singleton',...b}});return NextResponse.json(r)}
