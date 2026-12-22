import type { Metadata } from 'next'
import { SITE_NAME } from './site'

/** Per-page title, description, canonical URL and social card. */
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const full = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: path,
      title: full,
      description,
      images: OG_IMAGE,
    },
    twitter: { card: 'summary_large_image', title: full, description, images: OG_IMAGE },
  }
}

export const OG_IMAGE = [
  {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'AeroServe Youth Program. We build gliders. Kids make them fly.',
  },
]
