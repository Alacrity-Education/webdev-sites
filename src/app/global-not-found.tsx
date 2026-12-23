import type { Metadata } from 'next'
import React from 'react'
import { Hero } from '@/components/Hero'
import { href, UI } from '@/i18n'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import { Shell } from './Shell'

const t = UI.ro

export const metadata: Metadata = { ...baseMetadata, title: `${t.notFound} | ${SITE_NAME}`, description: t.notFoundText }

export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: t.notFound,
          lead: t.notFoundText,
          actions: [
            { label: 'Prima pagină', href: href('ro', 'home') },
            { label: 'English', href: href('en', 'home') },
            { label: 'Français', href: href('fr', 'home') },
          ],
        }}
        lang="ro"
      />
    </Shell>
  )
}
