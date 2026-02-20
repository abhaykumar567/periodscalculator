import { NextRequest, NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function POST(req:NextRequest){const {items}=await req.json();for(const a of items||[]){await prisma.adSlot.upsert({where:{slotKey:a.slotKey},update:a,create:a})}return NextResponse.json({ok:true});}
