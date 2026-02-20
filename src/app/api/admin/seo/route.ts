import { NextRequest, NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function POST(req:NextRequest){const {seoJson}=await req.json();const r=await prisma.siteSettings.update({where:{id:'singleton'},data:{seoJson}});return NextResponse.json(r)}
