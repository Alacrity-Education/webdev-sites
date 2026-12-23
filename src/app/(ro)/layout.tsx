import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'
import '../globals.css'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ro">{children}</Shell>
}

export const metadata = baseMetadata
