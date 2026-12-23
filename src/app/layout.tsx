import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import React from 'react'
import { Phones } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { email, official, stations } from '@/site/company'
import { contact, itp, menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const font = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font' })

export const metadata: Metadata = {
  ...pageMeta(
    'M&V Auto',
    'Inspecție tehnică periodică (ITP) în Cluj-Napoca, la două stații: str. Oașului 293 și str. A. V. Voievod 55. Programări la telefon.',
    'M&V Auto: ITP în Cluj-Napoca, la două stații',
  ),
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mvauto.webdev.alacrity.ro'),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={font.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Săriți la conținut
        </a>
        <header className="top">
          <div className="wrap bar">
            <a aria-label="M&V Auto, prima pagină" className="logo" href="/">
              M&amp;V <span>Auto</span>
            </a>
            <SiteMenu cta={contact} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            {stations.map((s) => (
              <div key={s.id}>
                <h2>
                  {s.street} <span className="nb">nr. {s.number}</span>
                </h2>
                <p>{s.town}</p>
                <Phones station={s} />
              </div>
            ))}
            <div>
              <h2>ITP Cluj</h2>
              <ul>
                {itp.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>M&amp;V Auto S.R.L.</h2>
              <ul>
                <li>
                  <a href="/">Acasă</a>
                </li>
                <li>
                  <a href="/intrebari">Întrebări</a>
                </li>
                <li>
                  <a href={contact.href}>{contact.label}</a>
                </li>
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-{'⁠'}ul oficial:{' '}
              <a href={official}>mvauto.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
