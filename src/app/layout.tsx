import type { Metadata, Viewport } from 'next'
import { Rubik } from 'next/font/google'
import React from 'react'
import { Address, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const font = Rubik({ subsets: ['latin', 'latin-ext'], variable: '--font' })

export const metadata: Metadata = {
  ...pageMeta(
    'AutoCSI',
    'Service auto multimarcă în Cluj-Napoca, Bulevardul Muncii nr. 12: diagnoză, frâne, direcție, climă, vulcanizare, ITP. Telefon 0745 315 029.',
    'AutoCSI: service auto în Cluj-Napoca',
  ),
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://autocsi.webdev.alacrity.ro'),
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
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="AutoCSI, prima pagină" height={1072} src="/logo.svg" width={2064} />
            </a>
            <SiteMenu items={menu} />
            <Tel className="call">
              <span className="sr">Sunați la </span>
            </Tel>
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>AutoCSI</h2>
              <p>Service auto multimarcă</p>
              <Address />
            </div>
            <div>
              <h2>Contact</h2>
              <ul>
                <li>
                  <Tel />
                </li>
                <li>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul>
                {menu.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-{'⁠'}ul oficial:{' '}
              <a href={official}>autocsi.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
