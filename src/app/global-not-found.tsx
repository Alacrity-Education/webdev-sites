import React from 'react'
import { fonts } from './fonts'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { baseMeta, pageMeta } from '@/site/meta'
import { PageHead } from '@/site/parts'
import '@/site/site-menu.css'
import './globals.css'

export const metadata = { ...baseMeta, ...pageMeta('/', 'Pagina nu există', 'Pagina căutată nu există pe acest site.') }

export default function NotFound() {
  return (
    <html lang="ro" className={fonts}>
      <body>
        <Header />
        <main id="continut">
          <PageHead title="Pagina nu există">
            <p>Adresa este greșită sau pagina a fost mutată.</p>
            <p className="buttons">
              <a className="btn" href="/spectacole">
                Vezi spectacolele
              </a>
              <a className="btn ghost" href="/">
                Prima pagină
              </a>
            </p>
          </PageHead>
        </main>
        <Footer />
      </body>
    </html>
  )
}
