import type { Metadata, Viewport } from 'next'
import { Overpass } from 'next/font/google'
import React from 'react'
import { Address, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://msamotors.webdev.alacrity.ro'),
  title: { default: 'MSA Motors: tahografe în Timișoara', template: '%s | MSA Motors' },
  description:
    'Verificare, montaj și service pentru tahografe analogice, digitale și inteligente, pe Str. Chimiștilor nr. 2, Timișoara. Programări: 0723 618 288.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
  openGraph: { locale: 'ro_RO', type: 'website', images: [{ url: '/msamotors-og.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#d8232a' }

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
              <img alt="MSA Motors, prima pagină" height={1040} src="/logo.svg" width={4088} />
            </a>
            <a className="call" href={company.phones[0].href}>
              <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
                <path
                  d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr">Sunați pentru programări: </span>
              <span className="number">{company.phones[0].show}</span>
            </a>
            <SiteMenu
              cta={{ label: `Programări: ${company.phones[0].show}`, href: company.phones[0].href }}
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
              <h2>MSA Motors</h2>
              <Address />
              <p>
                <a href={company.map}>Harta în Google Maps</a>
              </p>
            </div>
            <div>
              <h2>Programări</h2>
              <ul>
                {company.phones.map((p) => (
                  <li key={p.show}>
                    <Tel to={p} />
                  </li>
                ))}
                <li>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
                <li>
                  <a href={company.facebook}>Facebook</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul className="two">
                <li>
                  <a href="/">Prima pagină</a>
                </li>
                {menu.map((m) => (
                  <li key={m.href}>
                    <a href={m.href}>{m.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
              <a href={official}>msamotors.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
