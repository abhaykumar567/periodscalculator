import Link from 'next/link';
import { prisma } from '@/lib/db';
export default async function Blog(){const posts=await prisma.blogPost.findMany({where:{published:true},orderBy:{publishedAt:'desc'}});return <div><h1 className='text-2xl font-bold mb-4'>Blog</h1><div className='space-y-3'>{posts.map(p=><article key={p.id} className='card p-4'><h2 className='font-semibold'><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p>{p.excerpt}</p></article>)}</div></div>}
