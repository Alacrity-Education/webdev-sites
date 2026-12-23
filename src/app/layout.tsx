import type { Metadata, Viewport } from 'next'
import { Titillium_Web } from 'next/font/google'
import React from 'react'
import { Address, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { official, points } from '@/site/company'
import { menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const font = Titillium_Web({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font' })

export const metadata: Metadata = {
  ...pageMeta(
    'Auto Variant',
    'Geometrie roți, anvelope și jante, echilibrat și îndreptat jante în București: Bd. Ion Mihalache 259 și Șos. Petricani 24.',
    'Auto Variant: geometrie roți, anvelope și jante, București',
  ),
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://autovariant.webdev.alacrity.ro'),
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
              <img alt="Auto Variant, prima pagină" height={109} src="/logo.svg" width={555} />
            </a>
            <SiteMenu items={menu} />
            <ul className="tels">
              {points.map((p) => (
                <li key={p.id}>
                  <Tel to={p.phones[0]}>
                    <span className="sr">Sunați la punctul de lucru </span>
                    <span className="what">{p.name} </span>
                  </Tel>
                </li>
              ))}
            </ul>
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            {points.map((p) => (
              <div key={p.id}>
                <h2>{p.name}</h2>
                <Address point={p} />
                <ul>
                  {p.phones.map((t) => (
                    <li key={t.show}>
                      <Tel to={t} />
                    </li>
                  ))}
                  <li>
                    <a href={`mailto:${p.email}`}>{p.email}</a>
                  </li>
                </ul>
              </div>
            ))}
            <div>
              <h2>Pagini</h2>
              <ul>
                {menu.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-{'⁠'}ul oficial:{' '}
              <a href={official}>autovariant.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
