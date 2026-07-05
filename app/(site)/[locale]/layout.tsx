import type { Metadata, Viewport } from 'next';
import { VT323, Press_Start_2P } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getSettings, pick, pickLocalized } from '@/lib/settings';
import Analytics from '@/components/Analytics';
import '@/app/globals.css';

const terminal = VT323({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--font-vt323',
  display: 'swap'
});

const pixel = Press_Start_2P({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--font-press',
  display: 'swap'
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#010401',
  width: 'device-width',
  initialScale: 1
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const s = await getSettings();

  const siteUrl = pick(s, 'seo.siteUrl', 'https://ihoflaz.com');
  const name = pick(s, 'personal.name', 'İbrahim Hulusi Oflaz');
  const title = pickLocalized(s, 'seo.title', locale, name);
  const description = pickLocalized(s, 'seo.desc', locale);
  const ogImage = pick(s, 'seo.ogImage');
  const bing = pick(s, 'verify.bing');

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: pick(s, 'seo.keywords'),
    authors: [{ name, url: siteUrl }],
    creator: name,
    alternates: {
      canonical: `/${locale}`,
      languages: { tr: '/tr', en: '/en', 'x-default': '/tr' }
    },
    openGraph: {
      type: 'website',
      url: `/${locale}`,
      title,
      description,
      siteName: name,
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630 }] } : {})
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    },
    verification: {
      google: pick(s, 'verify.google') || undefined,
      yandex: pick(s, 'verify.yandex') || undefined,
      ...(bing ? { other: { 'msvalidate.01': bing } } : {})
    },
    robots: { index: true, follow: true }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const s = await getSettings();
  const siteUrl = pick(s, 'seo.siteUrl', 'https://ihoflaz.com');
  const name = pick(s, 'personal.name', 'İbrahim Hulusi Oflaz');
  const github = pick(s, 'personal.github');
  const linkedin = pick(s, 'personal.linkedin');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name,
        jobTitle: pickLocalized(s, 'personal.title', locale),
        email: pick(s, 'personal.email'),
        url: siteUrl,
        sameAs: [
          github && `https://github.com/${github}`,
          linkedin && `https://linkedin.com/in/${linkedin}`
        ].filter(Boolean),
        address: {
          '@type': 'PostalAddress',
          addressLocality: pickLocalized(s, 'personal.location', locale)
        }
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: pickLocalized(s, 'seo.title', locale, name),
        description: pickLocalized(s, 'seo.desc', locale),
        inLanguage: locale === 'tr' ? 'tr-TR' : 'en-US',
        publisher: { '@id': `${siteUrl}/#person` }
      }
    ]
  };

  return (
    <html
      lang={locale}
      className={`${terminal.variable} ${pixel.variable}`}
      style={
        {
          '--font-term': 'var(--font-vt323)',
          '--font-pixel': 'var(--font-press)'
        } as React.CSSProperties
      }
    >
      <body className="font-sans text-xl">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <div className="crt-overlay" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
