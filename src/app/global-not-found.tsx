import type { Metadata } from 'next'
import { Frame } from '@/components/Frame'
import { Hero } from '@/components/Hero'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | FAUR SA',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Frame lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Alegeți o pagină din meniu sau una de mai jos.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Confecții metalice', href: '/confectii-metalice' },
            { label: 'Contact', href: '/contact' },
            { label: 'English', href: '/en' },
          ],
        }}
        lang="ro"
      />
    </Frame>
  )
}
