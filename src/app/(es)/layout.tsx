import React from 'react'
import { Html, siteMetadata } from '@/components/Html'

export const metadata = siteMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Html lang="es">{children}</Html>
}
