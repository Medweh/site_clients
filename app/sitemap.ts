import { MetadataRoute } from 'next'
import { CANONICAL_SITE_URL, PUBLIC_ROUTES } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: `${CANONICAL_SITE_URL}${route === '/' ? '' : route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '/' ? 1 : 0.8,
  }))
}
