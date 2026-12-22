import type { Metadata } from 'next'
import React from 'react'
import { Shell } from '@/site/components/Shell'
import { SITE_URL } from '@/site/meta'

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="hu">{children}</Shell>
}
