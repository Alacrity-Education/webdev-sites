import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import React from 'react'
import { Address, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font' })

/** The picture shown when a link to the site is shared (public/og.jpg). */
const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: 'Sigla Automobile Viena și titlul „Service de camioane în Gilău”, cu fotografia unui cap tractor în atelier' }

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://automobileviena.webdev.alacrity.ro'),
  title: { default: 'Automobile Viena: service camioane și tractări, Gilău', template: '%s | Automobile Viena' },
  description: 'Service de camioane, remorci și autoturisme în Gilău, județul Cluj. Tractări non-stop: 0740 256 484.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', siteName: 'Automobile Viena', locale: 'ro_RO', images: [shareImage] },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#c8002a' }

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
          <div className="strip">
            <div className="wrap">
              <p>
                Tractări <span className="wide">și asistență pe traseu</span> <span className="nb">non-stop</span>
              </p>
              <Tel to={company.towing}>
                <span className="sr">Sunați pentru tractare: </span>
              </Tel>
            </div>
          </div>
          <div className="wrap bar">
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Automobile Viena, prima pagină" height={268} src="/logo.svg" width={400} />
            </a>
            <SiteMenu items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>Automobile Viena</h2>
              <Address />
              <p>
                <a href="/tractari-auto#drum">Cum ajungeți</a>
              </p>
            </div>
            <div>
              <h2>Telefon</h2>
              <ul>
                <li>
                  <Tel to={company.towing}>Tractări, non-stop: </Tel>
                </li>
                <li>
                  <Tel to={company.office}>Atelier: </Tel>
                </li>
                <li>
                  <Tel to={company.mobile}>Mobil: </Tel>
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
              <a href={official}>www.automobileviena.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
