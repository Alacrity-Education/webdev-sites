import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { pageMetadata } from '@/utilities/siteMetadata'

const title = 'Pagina nu a fost găsită'
const description = 'Adresa căutată nu există pe acest site.'
// No canonical address: this page answers for every wrong one.
export const metadata: Metadata = { ...pageMetadata({ slug: '404', title, meta: { description } }), alternates: undefined }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Meniu delivery', href: '/delivery' },
          { label: 'Catering', href: '/catering' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
