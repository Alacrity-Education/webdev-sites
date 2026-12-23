import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Az oldal nem található | TELEGLOB SRL', description: 'A keresett cím nem létezik ezen a weboldalon.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Az oldal nem található',
        lead: 'A keresett cím nem létezik, vagy megváltozott. Használja a menüt, vagy lépjen tovább innen:',
        actions: [
          { label: 'Kezdőlap', href: '/' },
          { label: 'Elérhetőségeink', href: '/elerhetosegeink' },
        ],
      }}
    />
  )
}
