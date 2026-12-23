import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from './fonts'

/** The whole document around a page. */
export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
