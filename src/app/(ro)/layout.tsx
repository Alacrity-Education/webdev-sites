import React from 'react'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="ro">{children}</Shell>
}
export const metadata = baseMetadata
