import type { MetadataRoute } from 'next';
import { treatmentSlugs } from '@/lib/treatments';

const base = 'https://none32.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${base}/es`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    ...treatmentSlugs.flatMap((slug) =>
      ['', '/es'].map((locale) => ({
        url: `${base}${locale}/treatments/${slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      }))
    ),
    {
      url: `${base}/partners`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${base}/es/aviso-de-privacidad`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${base}/es/partners`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${base}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ];
}
