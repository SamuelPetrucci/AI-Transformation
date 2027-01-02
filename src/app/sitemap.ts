import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { SUITE } from '@/config/suite'

const site = 'https://aitransformationllc.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${site}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const products = ['', ...SUITE.map((p) => `/${p.slug}`)].map((path) => ({
    url: `${site}/products${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  return [
    ...products,
    {
      url: `${site}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...['receptionist', 'content', 'content/drone', 'construction', 'growth', 'work', 'pricing', 'services'].map((path) => ({
      url: `${site}/${path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: `${site}/industries`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${site}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...posts,
  ]
}
