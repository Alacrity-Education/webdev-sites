import type { Metadata } from 'next'
import { photos } from './photos'

/** Title and description of a page, repeated in the data shown when its link is shared. */
export const pageMeta = (title: string, description: string, name = `${title} | AD Paneuro`): Metadata => ({
  title: { absolute: name },
  description,
  openGraph: {
    title: name,
    description,
    locale: 'ro_RO',
    type: 'website',
    images: [{ url: photos.curte.src, width: photos.curte.width, height: photos.curte.height }],
  },
})
