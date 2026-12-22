import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'
import { Address, MapLink, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--font' })

const title = 'Imaxim: service auto și ITP în Ploiești'
const description =
  'Întreținere, reparații și inspecții tehnice periodice pentru orice marcă de mașină, în Ploiești. Programări: 0733 118 822.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://imaxim.webdev.alacrity.ro'),
  title: { default: title, template: '%s | Imaxim' },
  description,
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description, locale: 'ro_RO', type: 'website', images: [{ url: '/imaxim-og.png', width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#444645' }

const links = menu.flatMap((m) => (m.href ? [{ label: m.label, href: m.href }] : []))
const groups = menu.flatMap((m) =>
  m.children ? [{ title: m.label, links: m.children.flatMap((c) => ('href' in c ? [c] : c.children)) }] : [],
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
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Imaxim, prima pagină" height={340} src="/logo.svg" width={862} />
            </a>
            <a className="call" href={company.booking.href}>
              <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
                <path
                  d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr">Sunați pentru programări: </span>
              <span className="number">{company.booking.show}</span>
            </a>
            <SiteMenu cta={{ label: `Programări: ${company.booking.show}`, href: company.booking.href }} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>Imaxim</h2>
              <Address />
              <p>
                <MapLink className="" />
              </p>
            </div>
            <div>
              <h2>Telefon și e-mail</h2>
              <ul>
                <li>
                  <Tel to={company.booking}>Programări: </Tel>
                </li>
                <li>
                  <Tel to={company.office}>Telefon/fax: </Tel>
                </li>
                <li>
                  <Tel to={company.office2}>Telefon/fax: </Tel>
                </li>
                <li>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
              </ul>
            </div>
            {groups.map((g) => (
              <div key={g.title}>
                <h2>{g.title}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Pagini</h2>
              <ul>
                <li>
                  <a href="/">Prima pagină</a>
                </li>
                {links.map((l) => (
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
              <a href={official}>www.imaxim.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
