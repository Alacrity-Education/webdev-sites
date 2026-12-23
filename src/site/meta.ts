import type { Metadata } from 'next'

const images = [
  { url: '/rollserv-share.png', width: 1200, height: 630, alt: 'Roll Serv, service auto și stație ITP la Gura Câlnăului, Buzău' },
]
export const pageMeta = (title: string, description: string): Metadata => ({
  title: { absolute: title },
  description,
  openGraph: { title, description, locale: 'ro_RO', type: 'website', images },
})
