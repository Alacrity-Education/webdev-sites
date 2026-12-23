import type { Metadata, Viewport } from 'next'
import { Sofia_Sans } from 'next/font/google'
import React from 'react'
import { Address, Ext, Mail, MapLink, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { booking, menu } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://rollserv.webdev.alacrity.ro'),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#305088' }

const pages = menu.flatMap((m) => (m.href ? [{ label: m.label, href: m.href }] : []))
const groups = menu.flatMap((m) =>
  m.children ? [{ title: m.label, links: m.children.flatMap((c) => ('href' in c ? [c] : c.children)) }] : [],
)
const Links = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </div>
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={font.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Săriți la conținut
        </a>
        <header className="top">
          <div className="wrap bar">
            <a aria-label="Roll Serv, prima pagină" className="logo" href="/">
              Roll Serv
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
            <SiteMenu cta={booking} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div className="flow">
              <h2>{company.legal}</h2>
              <Address />
              <p>
                <MapLink />
              </p>
              <p>
                <Tel>Telefon: </Tel>
                <br />
                <Mail />
              </p>
            </div>
            {groups.map((g) => (
              <Links key={g.title} {...g} />
            ))}
            <div>
              <Links links={[...pages, booking]} title="Pagini" />
              <Ext href={company.facebook}>Facebook</Ext>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
              <a href={official}>www.rollserv.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
