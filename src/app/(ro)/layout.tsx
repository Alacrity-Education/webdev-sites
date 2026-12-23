import React from 'react'
import { font } from '@/site/font'
import { base } from '@/site/meta'
import '@/site/site.css'
import '@/site/site-menu.css'

export const metadata = base

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={font.variable} lang="ro">
      <body>{children}</body>
    </html>
  )
}
