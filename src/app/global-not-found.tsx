import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | CUSCO',
  description: 'Adresa căutată nu există pe acest site.',
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/cusco-icon.svg', type: 'image/svg+xml' }] },
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Produse', href: '/produse' },
            { label: 'Servicii', href: '/servicii' },
            { label: 'Contact', href: '/contact' },
            { label: 'English', href: '/en' },
          ],
        }}
        lang="ro"
      />
    </Shell>
  )
}
