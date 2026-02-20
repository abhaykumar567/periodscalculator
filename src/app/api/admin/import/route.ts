import { NextRequest, NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function POST(req:NextRequest){const data=await req.json();if(data.settings) await prisma.siteSettings.upsert({where:{id:'singleton'},update:data.settings,create:{id:'singleton',...data.settings}});return NextResponse.json({ok:true})}
