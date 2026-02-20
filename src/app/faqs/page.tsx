import { prisma } from '@/lib/db';
export default async function FAQs(){ const faqs=await prisma.fAQ.findMany({orderBy:{order:'asc'}}); return <div className='space-y-3'><h1 className='text-2xl font-bold'>FAQs</h1>{faqs.map(f=><div className='card p-4' key={f.id}><h3 className='font-semibold'>{f.question}</h3><p>{f.answer}</p></div>)}</div>;}
