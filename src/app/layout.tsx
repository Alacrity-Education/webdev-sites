import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import React from 'react'
import { Address, Mail, MapLink, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mirfo.webdev.alacrity.ro'),
  title: { default: 'Mirfo: utilaje de balastieră și carieră, Comănești', template: '%s | Mirfo' },
  description:
    'Stații de concasare-sortare, utilaje noi și second-hand, piese de schimb și de uzură, service pentru balastiere și cariere. Comănești, județul Bacău, telefon 0234 374 594.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
  openGraph: { locale: 'ro_RO', type: 'website', images: [{ url: '/mirfo-og.jpg', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#0b4560' }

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
              <img alt="Mirfo SRL, prima pagină" height={146} src="/logo.svg" width={635} />
            </a>
            <a className="call" href={company.phone.href}>
              <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
                <path
                  d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr">Sunați: </span>
              <span className="number">{company.phone.show}</span>
            </a>
            <SiteMenu cta={{ label: `Sunați: ${company.phone.show}`, href: company.phone.href }} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Mirfo SRL" height={146} loading="lazy" src="/logo-alb.svg" width={635} />
              <p>{company.tagline}</p>
            </div>
            <div>
              <h2>Contact</h2>
              <Address />
              <ul>
                <li>
                  <Tel>Telefon/fax: </Tel>
                </li>
                <li>
                  <Mail />
                </li>
                <li>
                  <MapLink />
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
              <a href={official}>www.mirfo.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
