import type { MetadataRoute } from 'next';
import { getSettings, pick } from '@/lib/settings';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const s = await getSettings();
  const base = pick(s, 'seo.siteUrl', 'https://ihoflaz.com').replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api']
      }
    ],
    sitemap: `${base}/sitemap.xml`
  };
}
