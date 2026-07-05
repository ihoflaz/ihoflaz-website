import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Yönetim Paneli | ihoflaz.com',
  robots: { index: false, follow: false }
};

export default function AdminRootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  // Admin okunabilirlik için Inter'de kalır; tema renkleri siteyle ortak
  return (
    <html
      lang="tr"
      className={inter.variable}
      style={
        {
          '--font-term': 'var(--font-inter)',
          '--font-pixel': 'var(--font-inter)'
        } as React.CSSProperties
      }
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
