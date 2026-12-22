import React from 'react'

import { Logo } from '@/components/Logo'
import { sans } from '@/components/fonts'
import { baseMetadata, OFFICIAL_URL } from '@/utilities/siteMetadata'
import '../globals.css'

/** The official site has English only for its introduction, so this layout carries one page. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap header-row">
            <a className="brand" href="/en">
              <Logo alt="FONSS, English page" />
            </a>
            <a className="btn btn-line" href="/" hrefLang="ro" lang="ro">
              Română
            </a>
          </div>
        </header>
        <main id="content">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <address>
              <strong>Federation of Non-Governmental Organisations for Social Services (FONSS)</strong>
              <p>Str. Gându nr. 10A, 700013 Iași, Romania</p>
              <p>
                <a href="tel:+40740513864">+40 740 513 864</a>
              </p>
              <p>
                <a href="mailto:office@fonss.ro">office@fonss.ro</a>
              </p>
            </address>
            <p className="footer-notice">
              Redesign proposal by Alacrity. Unofficial site; official site: <a href={OFFICIAL_URL}>fonss.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}

export const metadata = baseMetadata
