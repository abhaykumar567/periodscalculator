import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CycleCare',
  description: 'Period, ovulation, and fertile window calculator for people who menstruate.',
  openGraph: { title: 'CycleCare', description: 'Know what’s coming. Feel in control.' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang='en'><body><main className='mx-auto min-h-screen max-w-5xl p-4'>{children}</main></body></html>;
}
