import type { MetadataRoute } from 'next';
import { PLATFORMS } from '../constants/platforms';

const SITE_URL = 'https://news.orz.ai';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'hourly',
    },
    {
      url: `${SITE_URL}/all`,
      lastModified,
      changeFrequency: 'hourly',
    },
    {
      url: `${SITE_URL}/history`,
      lastModified,
      changeFrequency: 'daily',
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: 'monthly',
    },
    {
      url: `${SITE_URL}/api-docs`,
      changeFrequency: 'monthly',
    },
    ...PLATFORMS.map((platform) => ({
      url: `${SITE_URL}/platform/${platform.code}`,
      lastModified,
      changeFrequency: 'hourly' as const,
    })),
  ];
}
