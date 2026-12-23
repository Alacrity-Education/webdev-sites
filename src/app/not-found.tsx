import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Page not found | Develtor', description: 'This address does not exist on this website.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Page not found',
        lead: 'This address does not exist or has changed. Use the menu, or go to one of these pages.',
        actions: [
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
