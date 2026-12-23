import type { Metadata } from 'next'
import { Shell } from '@/components/Shell'
import { Buttons } from '@/components/Text'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = { ...baseMetadata, title: 'Pagina nu a fost găsită | Aqua Montaj', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Shell lang="ro">
      <section className="hero wrap hero-last">
        <div className="hero-text">
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată. Folosiți meniul de sus.</p>
          <p lang="en">This page does not exist. The menu above leads to the other pages.</p>
          <Buttons
            actions={[
              { label: 'Pagina de început', href: '/' },
              { label: 'English home page', href: '/en' },
            ]}
          />
        </div>
      </section>
    </Shell>
  )
}
