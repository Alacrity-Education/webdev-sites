import type { Metadata, Viewport } from 'next'
import { Encode_Sans } from 'next/font/google'
import React from 'react'
import { Address, MapLink, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const font = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://cibatex.webdev.alacrity.ro'),
  ...pageMeta(
    'Cibatex: caroserie și vopsitorie auto în Timișoara',
    'Reparații ale caroseriei, vopsitorie și tinichigerie auto în Timișoara, Str. Horea, nr. 8. Telefon: 0256 473 311.',
  ),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#0a5499' }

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
              <img alt="Cibatex, prima pagină" height={660} src="/logo.svg" width={1820} />
            </a>
            <a className="call" href={company.phone.href}>
              <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
                <path
                  d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr">Sunați la </span>
              <span className="number">{company.phone.show}</span>
            </a>
            <SiteMenu
              cta={{ label: `Sunați: ${company.phone.show}`, href: company.phone.href }}
              items={menu}
            />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>{company.legal}</h2>
              <Address />
              <p>
                <MapLink />
              </p>
            </div>
            <div>
              <h2>Telefon și fax</h2>
              <ul>
                <li>
                  <Tel>Telefon: </Tel>
                </li>
                <li>
                  Fax: <span className="nb">{company.fax}</span>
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
              Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
              <a href={official}>cibatex.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
