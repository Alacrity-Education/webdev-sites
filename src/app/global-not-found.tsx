import type { Metadata } from 'next'
import React from 'react'
import { sans } from '@/components/fonts'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = { ...baseMetadata, title: 'Pagina nu a fost găsită | Reacto', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <Shell lang="ro" pair="hu">
          <Hero
            hero={{
              title: 'Pagina nu a fost găsită',
              lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul sau mergeți la una dintre paginile de mai jos.',
              actions: [
                { label: 'Pagina de început', href: '/' },
                { label: 'Echipamente de protecție', href: '/echipamente-de-protectie' },
                { label: 'Contact', href: '/contact' },
              ],
            }}
            lang="ro"
          />
          <p className="wrap" lang="hu">
            Az oldal nem található. <a href="/hu">Vissza a magyar kezdőlapra</a>
          </p>
        </Shell>
      </body>
    </html>
  )
}
