import type { Metadata, Viewport } from 'next'
import { Source_Sans_3 } from 'next/font/google'
import type { ReactNode } from 'react'

import { Handset, Tel, tel } from '@/components/Bits'
import { FooterGroup } from '@/components/FooterGroup'
import { CATALOGUE, MENU } from '@/components/menu'
import { SiteMenu } from '@/components/SiteMenu'
import { COMPANY, OFFICIAL, PHONES } from '@content/site'

import './site-menu.css'
import './globals.css'

const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/brand/favicon.svg' },
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#8a0f14' }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body>
        <a className="skip" href="#continut">Sari la conținut</a>
        <header className="site-header">
          <div className="wrap header-row">
            <a className="brand" href="/"><img src="/brand/riana.svg" width={130} height={56} alt="Riana, prima pagină" /></a>
            <a className="call" href={tel(PHONES[0])} aria-label={`Sunați la ${PHONES[0]}`}><Handset />Sunați</a>
            <SiteMenu items={MENU} cta={{ label: PHONES[0].replaceAll(' ', ' '), href: tel(PHONES[0]) }} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-top">
            <div>
              <img src="/brand/riana-alb.svg" width={130} height={56} alt="Riana" />
              <p className="footer-label">Comenzi la</p>
              {PHONES.map((n) => <p key={n} className="footer-tel"><Tel n={n} /></p>)}
            </div>
            <nav className="footer-menu" aria-label="Meniul din subsol">
              <div className="footer-group">
                <FooterGroup label="Catalog produse">
                  {CATALOGUE.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                </FooterGroup>
              </div>
              <div className="footer-group footer-plain">
                <ul>{MENU.filter((m) => m.href).map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
              </div>
            </nav>
            <div className="footer-legal">
              <p>{COMPANY.name}</p>
              <p>CIF {COMPANY.cif}</p>
              <p>Reg. Com. {COMPANY.reg}</p>
              <p><a href="https://anpc.ro/">ANPC</a></p>
            </div>
          </div>
          <p className="wrap disclaimer">Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={`${OFFICIAL}/`}>rianacom.ro</a></p>
        </footer>
      </body>
    </html>
  )
}
