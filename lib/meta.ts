import type { Metadata } from 'next'
import { SITE_NAME } from './site'

/** Per-page title, description, canonical URL and social card. */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string
  description: string
  path: string
  /** A 1200 x 630 card of the page's own. Defaults to the site card. */
  image?: { url: string; alt: string }
}): Metadata {
  const images = image ? [{ ...image, width: 1200, height: 630 }] : OG_IMAGE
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
      images,
    },
    twitter: { card: 'summary_large_image', title: full, description, images },
  }
}

export const OG_IMAGE = [
  {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'AeroServe Youth Program. Built by students. Flown by kids.',
  },
]
