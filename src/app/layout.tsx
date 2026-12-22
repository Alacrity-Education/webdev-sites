import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'
import { Address, Mail, MapLink, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { callOuts, menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const text = Archivo({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--text' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://infraplan.webdev.alacrity.ro'),
  ...pageMeta(
    'Infra Plan: instalații de gaze, apă, canal și termice, București',
    'Proiectare și execuție de rețele, branșamente și instalații de gaze naturale, apă și canal, instalații termice și sanitare. Intervenții gaze: 021 337 32 37.',
  ),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#f05929' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={text.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Săriți la conținut
        </a>
        <header className="top">
          <div className="strip">
            <div className="wrap">
              <a href="/contact">
                Str. Jiului <span className="nb">nr. 143</span>
                <span className="far">, sector 1, București</span>
              </a>
              <Tel>
                <span className="far">Telefon: </span>
              </Tel>
            </div>
          </div>
          <div className="wrap bar">
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Infra Plan, prima pagină" height={456} src="/logo.svg" width={1068} />
            </a>
            <SiteMenu cta={callOuts} items={menu} />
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
              <h2>Telefon și e-mail</h2>
              <ul>
                <li>
                  <Tel />
                </li>
                <li>
                  <Tel to={company.phone2} />
                </li>
                <li>
                  <Mail />
                </li>
                <li>
                  Fax: <span className="nb">{company.fax}</span>
                </li>
              </ul>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul className="pages">
                {[...menu, callOuts].map((m) => (
                  <li key={m.label}>
                    <a href={m.href}>{m.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-{'⁠'}ul oficial: <a href={official}>infraplan.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
