import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Az oldal nem található | Roland Const', description: 'A keresett cím nem létezik ezen a webhelyen.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Az oldal nem található',
        lead: 'A cím nem létezik vagy megváltozott. Válasszon a menüből, vagy induljon el innen:',
        actions: [
          { label: 'Kezdőlap', href: '/' },
          { label: 'Típusházak', href: '/tipus-hazak' },
          { label: 'Kapcsolat', href: '/kapcsolat' },
        ],
      }}
    />
  )
}
