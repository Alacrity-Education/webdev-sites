import type { Metadata } from 'next'
import { SITE_NAME, SITE_OG_IMAGE, SITE_TITLE, titleFor } from '@/utilities/siteMetadata'
import type { Img, Meta } from './types'

export const pageMeta = (meta: Meta, path: string, image?: Img | null): Metadata => {
  const title = path === '/' ? SITE_TITLE : titleFor(meta.title)
  return {
    title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'ro_RO',
      siteName: SITE_NAME,
      title,
      description: meta.description,
      url: path,
      images: [{ url: path === '/' ? SITE_OG_IMAGE : (meta.image ?? image)?.url ?? SITE_OG_IMAGE }],
    },
  }
}
