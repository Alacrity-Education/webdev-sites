import React from 'react'
import { sans } from '@/components/fonts'
import { baseMetadata } from '@/utilities/siteMetadata'
import '../globals.css'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="hu">
      <body>{children}</body>
    </html>
  )
}

export const metadata = baseMetadata
