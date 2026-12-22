import { Source_Sans_3 } from 'next/font/google'
import React from 'react'
import { Footer } from '@/site/components/Footer'
import { Header } from '@/site/components/Header'
import '@/site/site.css'

const sans = Source_Sans_3({
  weight: ['400', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--sans',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  robots: { index: false, follow: false },
  icons: { icon: '/sigla-cjcd.webp' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="ro">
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
