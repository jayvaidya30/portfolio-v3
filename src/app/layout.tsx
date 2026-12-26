import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Geist, Newsreader } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const newsreader = Newsreader({ subsets: ['latin'], axes: ['opsz'], variable: '--font-newsreader' });
const title = 'Jay Vaidya';
const description = 'Software engineer in Mumbai. Building a stock trading platform at PCS, and running EziBuilds, a product studio.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jayvaidya.site'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website' },
  twitter: { card: 'summary_large_image', creator: '@jayvaidya30' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable}`}>
      <body className="bg-page font-sans text-[16px] leading-[1.6] text-ink antialiased">{children}<Analytics /></body>
    </html>
  );
}
