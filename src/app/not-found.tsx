import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: `Page not found | ${SITE_NAME}`, description: 'This address does not exist on this site.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Page not found',
        lead: 'This address does not exist or has changed. Use the menu or go to one of these pages.',
        actions: [
          { label: 'Home page', href: '/' },
          { label: 'Quick-Bind', href: '/quick-bind' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
