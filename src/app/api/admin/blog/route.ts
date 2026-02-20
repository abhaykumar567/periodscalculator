import { NextRequest, NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function POST(req:NextRequest){const {items}=await req.json();for(const p of items||[]){await prisma.blogPost.upsert({where:{slug:p.slug},update:p,create:{...p,tags:p.tags||[]}})}return NextResponse.json({ok:true});}
