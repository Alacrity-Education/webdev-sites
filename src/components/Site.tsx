import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import type { Page } from '@/types'
import { sans } from './fonts'

/** The whole document, in the language of the page. */
export const Site: React.FC<{ page: Page; children: React.ReactNode }> = ({ page, children }) => (
  <html className={sans.variable} lang={page.lang}>
    <body>
      <a className="skip" href="#main">
        {page.ui.skip}
      </a>
      <Header page={page} />
      <main id="main">{children}</main>
      <Footer page={page} />
    </body>
  </html>
)
