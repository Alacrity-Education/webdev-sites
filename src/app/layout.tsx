import type { Metadata, Viewport } from 'next'
import { Fira_Sans, Fira_Sans_Condensed } from 'next/font/google'
import React from 'react'
import { Address, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { email, official, phones } from '@/site/company'
import { menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const text = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--text' })
const heads = Fira_Sans_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['700', '800'], variable: '--heads' })

export const metadata: Metadata = {
  ...pageMeta(
    'MCC AutoGlass',
    'Schimbare de parbrize, geamuri laterale și lunete în București, la atelierul din sectorul 5 sau la adresa clientului.',
    'MCC AutoGlass: parbrize și geamuri auto, București',
  ),
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mccautoglass.webdev.alacrity.ro'),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${text.variable} ${heads.variable}`} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Săriți la conținut
        </a>
        <header className="top">
          <div className="wrap bar">
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="MCC AutoGlass, prima pagină" height={63} src="/logo.svg" width={207} />
            </a>
            <SiteMenu items={menu} />
            <a className="button call" href={phones[0].href}>
              <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
                <path
                  d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"
                  fill="currentColor"
                />
              </svg>
              <span className="sr">Sunați la </span>
              <span className="number">{phones[0].show}</span>
            </a>
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>MCC AutoGlass S.R.L.</h2>
              <Address />
              <p>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            </div>
            <div>
              <h2>Telefoane</h2>
              <ul>
                {phones.map((p) => (
                  <li key={p.show}>
                    <Tel to={p} /> <span className="nb">{p.who}</span>
                  </li>
                ))}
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
              Propunere de redesign realizată de Alacrity. Site neoficial; site-⁠ul oficial:{' '}
              <a href={official}>mccautoglass.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
