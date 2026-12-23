import type { Metadata } from 'next'

/** Title, description, address and share image of one page. */
export const meta = (title: string, description: string, path: string): Metadata => ({
  title: `${title} | Riana`,
  description,
  alternates: { canonical: path },
  openGraph: {
    title, description, url: path, siteName: 'Riana', locale: 'ro_RO', type: 'website',
    images: [{ url: '/brand/share.png', width: 1200, height: 630, alt: 'Riana, sicrie complet echipate și respete. Comenzi la 0742 578 187 și 0744 520 398' }],
  },
  twitter: { card: 'summary_large_image' },
})
