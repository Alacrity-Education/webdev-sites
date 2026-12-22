import type { Metadata } from 'next'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Hero } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'
import { Shell, shellMetadata } from './Shell'

export const metadata: Metadata = {
  ...shellMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Shell footer={<Footer />} header={<Header />} lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată.',
          actions: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Servicii', href: '/servicii' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </Shell>
  )
}
