import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'
import '@/app/globals.css'

export const metadata = baseMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="hu">{children}</Shell>
}
