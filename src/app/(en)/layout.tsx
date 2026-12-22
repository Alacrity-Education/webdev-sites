import React from 'react'
import { fonts } from '../fonts'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { baseMeta } from '@/site/meta'
import '@/site/site-menu.css'
import '../globals.css'

export const metadata = baseMeta

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fonts}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header lang="en" />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <Footer lang="en" />
      </body>
    </html>
  )
}
