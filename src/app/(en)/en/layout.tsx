import React from 'react'
import { Footer } from '@/site/components/Footer'
import { Header } from '@/site/components/Header'
import { font } from '@/site/font'
import { base } from '@/site/meta'
import '@/site/site.css'

export const metadata = base

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={font.variable} lang="en">
      <body>
        <a className="skip" href="#continut">
          Skip to content
        </a>
        <Header lang="en" />
        <main id="continut">{children}</main>
        <Footer lang="en" />
      </body>
    </html>
  )
}
