import { Barlow } from 'next/font/google'
import React from 'react'
import { Footer } from '@/site/components/Footer'
import { Header } from '@/site/components/Header'
import '@/site/site.css'

const barlow = Barlow({
  weight: ['400', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--barlow',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={barlow.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
