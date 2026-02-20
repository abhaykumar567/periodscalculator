import { NextRequest, NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function POST(req:NextRequest){const b=await req.json();const r=await prisma.siteSettings.update({where:{id:'singleton'},data:{calculatorDefaultsJson:b.defaults,calculatorRangesJson:b.ranges}});return NextResponse.json(r)}
