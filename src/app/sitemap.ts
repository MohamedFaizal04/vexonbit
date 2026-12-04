import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vexonbit.in';
  return [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/industries`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/build-software`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/offers`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/portfolio`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/live-demo`, changeFrequency: 'monthly', priority: 0.7 }
  ];
}
