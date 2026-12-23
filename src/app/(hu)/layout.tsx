import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'
import '../globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="hu">{children}</Shell>
}

export const metadata = baseMetadata
