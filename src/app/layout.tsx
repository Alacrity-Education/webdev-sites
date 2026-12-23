import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans } from 'next/font/google'
import React from 'react'
import { Address, Hours, Out, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { contact, menu } from '@/site/menu'
import { image } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const font = IBM_Plex_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font' })
const title = 'Klass Auto-Moto: service auto, geometrie și ITP în Bacău'
const description =
  'Service auto multimarcă, geometrie, stație ITP și piese auto în Bacău, Gherăiești, str. Arinilor 1C. Telefon 0742 180 355.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://klassautomoto.webdev.alacrity.ro'),
  title: { default: title, template: '%s | Klass Auto-Moto' },
  description,
  openGraph: { title, description, locale: 'ro_RO', type: 'website', images: [image] },
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#22272b' }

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
              <p className="where">Str. Arinilor nr. 1C, Gherăiești, Bacău</p>
              <p>
                <span className="days">Luni–vineri </span>
                <span className="short">L–V </span>
                08:00–16:30
              </p>
              <Tel>
                <span className="what">Service și ITP: </span>
              </Tel>
            </div>
          </div>
          <div className="wrap bar">
            <a aria-label="Klass Auto-Moto, prima pagină" className="logo" href="/">
              <b>KLASS</b> AUTO-MOTO
            </a>
            <SiteMenu cta={contact} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>{company.name}</h2>
              <Address />
              <Hours />
              <p>Sunați înainte să veniți.</p>
            </div>
            <div>
              <h2>Contact</h2>
              <ul>
                <li>
                  <Tel>Service și ITP: </Tel>
                </li>
                <li>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
                <li>
                  <Out href={company.facebook}>Facebook</Out>
                </li>
                <li>
                  <a href="/contact">Cum ajungeți</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul className="pages">
                {menu.map((l) => (
                  <li key={l.label}>{l.external ? <Out href={l.href!}>{l.label}</Out> : <a href={l.href}>{l.label}</a>}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; <span className="nb">site-ul oficial:</span>{' '}
              <a href={official}>www.klassautomoto.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
