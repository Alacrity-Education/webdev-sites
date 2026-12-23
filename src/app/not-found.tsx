import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Page not found | Aviotrade Service', description: 'This address does not exist on this site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Page not found',
        lead: 'The address does not exist or has changed. Use the menu, or go to one of these pages.',
        actions: [
          { label: 'Home', href: '/' },
          { label: 'Capabilities', href: '/capabilities' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
