import React from 'react'
import { sans } from '@/components/fonts'
import { baseMetadata } from '@/utilities/siteMetadata'
import '../globals.css'

export const metadata = baseMetadata

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="en">
      <body>{children}</body>
    </html>
  )
}
