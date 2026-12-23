import type { Metadata } from 'next'

const images = [
  {
    url: '/share.png',
    width: 1200,
    height: 630,
    alt: 'Cibatex, caroserie și vopsitorie auto în Timișoara',
  },
]
export const pageMeta = (title: string, description: string): Metadata => ({
  title: { absolute: title },
  description,
  openGraph: { title, description, locale: 'ro_RO', type: 'website', images },
})
