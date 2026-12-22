import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Az oldal nem található | Midan Impex',
  description: 'A keresett cím nem létezik ezen az oldalon.',
}

export default function NotFound() {
  return (
    <Shell lang="hu">
      <Hero
        hero={{
          title: 'Az oldal nem található',
          lead: 'Ez a cím nem létezik vagy megváltozott. Használja a menüt, vagy válasszon az alábbi oldalak közül.',
          actions: [
            { label: 'Főoldal', href: '/' },
            { label: 'Termékeink', href: '/termekeink' },
            { label: 'Kapcsolat', href: '/kapcsolat' },
          ],
        }}
        lang="hu"
      />
      <div className="wrap band" lang="ro">
        <p>
          Pagina nu a fost găsită. <a href="/ro">Mergeți la pagina de început în limba română</a>.
        </p>
      </div>
    </Shell>
  )
}
