import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
export async function GET(){
 const [settings,faqs,posts,ads,audit]=await Promise.all([
  prisma.siteSettings.findUnique({where:{id:'singleton'}}),
  prisma.fAQ.findMany({orderBy:{order:'asc'}}),
  prisma.blogPost.findMany({orderBy:{createdAt:'desc'}}),
  prisma.adSlot.findMany(),
  prisma.auditLog.findMany({take:30,orderBy:{createdAt:'desc'}})
 ]);
 return NextResponse.json({settings,faqs,posts,ads,audit});
}
