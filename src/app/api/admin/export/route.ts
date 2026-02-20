import { NextResponse } from 'next/server';import { prisma } from '@/lib/db';
export async function GET(){const data={settings:await prisma.siteSettings.findUnique({where:{id:'singleton'}}),faqs:await prisma.fAQ.findMany(),posts:await prisma.blogPost.findMany(),ads:await prisma.adSlot.findMany()};return NextResponse.json(data)}
