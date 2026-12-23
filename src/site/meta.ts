import type { Metadata } from 'next'
import { photos } from './photos'

/** Title and description of a page, repeated in the data shown when its link is shared. */
export const pageMeta = (title: string, description: string, name = `${title} | Auto-Dom Luduș`): Metadata => ({
  title: { absolute: name },
  description,
  openGraph: {
    title: name,
    description,
    locale: 'ro_RO',
    type: 'website',
    images: [{ url: photos.hala.src, width: photos.hala.width, height: photos.hala.height }],
  },
})
