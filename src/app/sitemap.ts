import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://jayvaidya.site', changeFrequency: 'monthly', priority: 1 }];
}
