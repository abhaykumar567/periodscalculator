import { prisma } from '@/lib/db';
import { marked } from 'marked';

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({ where: { slug: params.slug } });
  if (!post || !post.published) return <div>Not found</div>;
  const html = marked.parse(post.contentMd);
  return <article className='prose max-w-none card p-6'><h1>{post.title}</h1><div dangerouslySetInnerHTML={{ __html: html }} /></article>;
}
