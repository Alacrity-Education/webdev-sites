import type { Metadata } from 'next'

/** Title and description of a page, repeated in the data shown when its link is shared. */
export const pageMeta = (title: string, description: string): Metadata => ({
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    locale: 'ro_RO',
    type: 'website',
    images: [{ url: '/infraplan-og.png', width: 1200, height: 630, alt: 'Infra Plan: proiectare și execuție instalații, București' }],
  },
})
