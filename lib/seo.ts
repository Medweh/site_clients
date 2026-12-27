import type { Metadata } from 'next'

export const CANONICAL_SITE_URL = (
  process.env.NEXT_PUBLIC_CANONICAL_SITE_URL || 'https://www.digitalservice.ma'
).replace(/\/$/, '')

export const PUBLIC_ROUTES = [
  '/',
  '/services',
  '/solutions-industrielles',
  '/gmao',
  '/iot',
  '/cabinet-medical',
  '/hotel',
  '/riad',
  '/correction-examens',
  '/realisations',
  '/about',
  '/contact',
] as const

type CreateSeoMetadataInput = {
  title: string
  description: string
  path: (typeof PUBLIC_ROUTES)[number]
}

export function createSeoMetadata({
  title,
  description,
  path,
}: CreateSeoMetadataInput): Metadata {
  const fullTitle = title.includes('DigitalService')
    ? title
    : `${title} | DigitalService`

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: 'DigitalService Portfolio',
      locale: 'fr_FR',
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
    },
  }
}
