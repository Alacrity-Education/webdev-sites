import React from 'react'
import { Root, rootMetadata } from '@/site/Root'

export const metadata = rootMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root lang="ro">{children}</Root>
}
