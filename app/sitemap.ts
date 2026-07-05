import type { MetadataRoute } from 'next';
import { getSettings, pick } from '@/lib/settings';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const s = await getSettings();
  const base = pick(s, 'seo.siteUrl', 'https://ihoflaz.com').replace(/\/$/, '');
  const lastModified = new Date();

  return [
    {
      url: `${base}/tr`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: { tr: `${base}/tr`, en: `${base}/en` }
      }
    },
    {
      url: `${base}/en`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: { tr: `${base}/tr`, en: `${base}/en` }
      }
    }
  ];
}
