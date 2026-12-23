import type { Metadata } from 'next'

const images = [{ url: '/share.png', width: 1200, height: 630, alt: 'MCC AutoGlass, București' }]
export const pageMeta = (title: string, description: string, name = `${title} | MCC AutoGlass`): Metadata => ({
  title: { absolute: name },
  description,
  openGraph: { title: name, description, locale: 'ro_RO', type: 'website', images },
})
