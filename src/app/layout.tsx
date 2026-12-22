import type { Metadata, Viewport } from 'next'
import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import './site-menu.css'
import './globals.css'

import { SiteMenu } from '@/site/SiteMenu'
import { EMAIL, Ext, MENIU, OFICIAL, Tel } from '@/site/ui'

const font = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pnportiledefier.webdev.alacrity.ro'),
  title: 'Parcul Natural Porțile de Fier',
  robots: { index: false, follow: false },
}
export const viewport: Viewport = { themeColor: '#0060a6' }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={font.variable}>
      <body>
        <a className="sari" href="#continut">Sari la conținut</a>
        <header className="antet">
          <div className="cadru antet-in">
            <a href="/" className="sigla" aria-label="Parcul Natural Porțile de Fier, prima pagină">
              <img src="/logo.svg" width="58" height="54" alt="" />
              <span>Parcul Natural<br />Porțile de Fier</span>
            </a>
            <SiteMenu items={MENIU} cta={{ label: 'Anunțuri', href: '/anunturi' }} />
          </div>
        </header>
        {children}
        <footer className="subsol">
          <div className="cadru">
            <div className="subsol-grupe">
              {MENIU.map((g) => (
                <section key={g.label}>
                  <h2>{g.label}</h2>
                  <ul>
                    {g.children.map((c) => (
                      <li key={c.label}>{c.external ? <Ext href={c.href}>{c.label}</Ext> : <a href={c.href}>{c.label}</a>}</li>
                    ))}
                  </ul>
                </section>
              ))}
              <section>
                <h2>Administrația parcului</h2>
                <p>Str. Pamfil Șeicaru nr. 3, Orșova 225200, județul Mehedinți</p>
                <p>Telefon/fax: <Tel /></p>
                <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              </section>
            </div>
            <div className="subsol-jos">
              <p>Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFICIAL}>pnportiledefier.ro</a></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
