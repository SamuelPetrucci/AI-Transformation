import type { Metadata } from 'next'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const full = `${title} | AI Transformation LLC`
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, type: 'website', images: ['/og-image.jpg'] },
    twitter: { card: 'summary_large_image', title: full, description, images: ['/og-image.jpg'] },
  }
}
