import { Alegreya_Sans } from 'next/font/google'
import React from 'react'
import { Footer } from '@/site/components/Footer'
import { Header } from '@/site/components/Header'
import '@/site/site.css'

const alegreya = Alegreya_Sans({
  weight: ['400', '500', '700', '800'],
  subsets: ['latin', 'latin-ext'],
  variable: '--alegreya',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  robots: { index: false, follow: false },
  icons: { icon: '/sigla.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={alegreya.variable} lang="ro">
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
