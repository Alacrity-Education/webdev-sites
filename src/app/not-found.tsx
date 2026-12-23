import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Page not found | ${SITE_NAME}`,
  description: 'This address does not exist or has changed.',
}

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Page not found',
        lead: 'This address does not exist or has changed.',
        actions: [
          { label: 'See the projects', href: '/projects' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
