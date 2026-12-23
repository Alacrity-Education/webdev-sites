import type { Metadata } from 'next'

export const image = { url: '/klass-auto-moto.png', width: 1200, height: 630, alt: 'Desen: autoutilitară pe elevator-foarfecă' }
/** Title and description of a page, repeated in the data shown when its link is shared. */
export const pageMeta = (title: string, description: string, name = `${title} | Klass Auto-Moto`): Metadata => ({
  title: { absolute: name },
  description,
  openGraph: { title: name, description, locale: 'ro_RO', type: 'website', images: [image] },
})
