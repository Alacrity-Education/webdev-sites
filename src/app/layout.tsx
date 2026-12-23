import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'
import { Address, Emails, MapLink, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { contact, menu, works } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mancarmotors.webdev.alacrity.ro'),
  title: { default: 'Mancar Motors: service auto și ITP, Constanța', template: '%s | Mancar Motors' },
  description:
    'Service auto și stație ITP în Constanța, pentru VW, Audi, Seat și Skoda de până la 3,5 tone. Telefon 0241 619 126.',
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Mancar Motors',
    images: [{ url: '/foto/partajare.jpg', width: 1200, height: 630, alt: 'Hala albastră Mancar Motors, cu trei porți deschise' }],
  },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#1150a8' }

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
              <img alt="Mancar Motors, prima pagină" height={580} src="/logo.svg" width={1362} />
            </a>
            <Tel className="bar-tel" to={company.office}>
              <span className="sr">Sunați la atelier: </span>
              <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
                <path
                  d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
                  fill="currentColor"
                />
              </svg>
            </Tel>
            <SiteMenu cta={contact} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>Mancar Motors</h2>
              <Address />
              <p>
                <MapLink />
              </p>
            </div>
            <div>
              <h2>Contact</h2>
              <ul>
                <li>
                  <Tel to={company.office}>Telefon: </Tel>
                </li>
                <li>
                  <Tel to={company.mobile}>Mobil: </Tel>
                </li>
                <Emails />
              </ul>
            </div>
            <div className="wide-col">
              <h2>Pagini</h2>
              <ul>
                {[{ label: 'Acasă', href: '/' }, { label: 'Despre noi', href: '/despre-noi' }, ...works, contact].map((l) => (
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
              <a href={official}>mancarmotors.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
