import type { Metadata } from 'next'

const images = [{ url: '/autocsi-share.png', width: 1200, height: 630, alt: 'AutoCSI, service auto în Cluj-Napoca' }]

/** Title and description of a page, repeated in the data shown when its link is shared. */
export const pageMeta = (title: string, description: string, name = `${title} | AutoCSI`): Metadata => ({
  title: { absolute: name },
  description,
  openGraph: { title: name, description, locale: 'ro_RO', type: 'website', images },
})
