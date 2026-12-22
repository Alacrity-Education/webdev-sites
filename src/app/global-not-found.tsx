import React from 'react'
import { Footer } from '@/site/components/Footer'
import { Header } from '@/site/components/Header'
import { PageHead } from '@/site/components/ui'
import { font } from '@/site/font'
import { base } from '@/site/meta'
import '@/site/site.css'

export const metadata = { ...base, title: 'Pagina nu există | ACDB', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <html className={font.variable} lang="ro">
      <body>
        <Header lang="ro" />
        <main id="continut">
          <PageHead lead="Adresa căutată nu există sau a fost mutată." title="Pagina nu există">
            <p className="actions">
              <a className="btn" href="/">
                Mergi la prima pagină
              </a>
              <a className="btn btn-line" href="/contact">
                Contactează ACDB
              </a>
            </p>
            <p lang="en">
              This page does not exist. <a href="/en">Go to the English home page</a>
            </p>
          </PageHead>
        </main>
        <Footer lang="ro" />
      </body>
    </html>
  )
}
