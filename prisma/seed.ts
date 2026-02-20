import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@cyclecare.local';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, role: 'superadmin' },
  });

  await prisma.siteSettings.upsert({ where: { id: 'singleton' }, update: {}, create: { id: 'singleton' } });

  const slots = ['header_banner','in_results_1','in_results_2','sidebar_desktop','sticky_mobile','footer_banner'];
  for (const slotKey of slots) {
    await prisma.adSlot.upsert({
      where: { slotKey },
      update: {},
      create: { slotKey, enabled: false, providerType: 'image_link', configJson: { imageUrl: '', targetUrl: '' } },
    });
  }

  await prisma.fAQ.createMany({ data: [
    { question: 'How accurate is this?', answer: 'It is an estimate for planning only.', order: 1 },
    { question: 'Do I need an account?', answer: 'No. Your entries can stay on your device.', order: 2 }
  ], skipDuplicates: true });

  await prisma.blogPost.upsert({
    where: { slug: 'welcome-to-cyclecare' },
    update: {},
    create: {
      title: 'Welcome to CycleCare', slug: 'welcome-to-cyclecare', excerpt: 'How to use CycleCare responsibly.',
      contentMd: '# Welcome\nCycleCare supports people who menstruate with estimation tools.',
      published: true, publishedAt: new Date(), tags: ['welcome']
    }
  });
}

main().finally(() => prisma.$disconnect());
