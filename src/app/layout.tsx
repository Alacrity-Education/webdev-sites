import type { Metadata, Viewport } from 'next'
import { Outfit } from 'next/font/google'
import React from 'react'
import { Address, Mail, Out, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { emails, official, phones, privacy } from '@/site/company'
import { contact, menu } from '@/site/menu'
import './globals.css'
import './site-menu.css'

const font = Outfit({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://automarc.webdev.alacrity.ro'),
  title: { default: 'Automarc Service: piese auto, service și ITP în Bistrița', template: '%s | Automarc Service' },
  description:
    'Stație ITP și service auto pe Str. Lucian Blaga nr. 17A, magazin de piese auto pe Str. General Grigore Bălan nr. 32, Bistrița.',
  openGraph: { locale: 'ro_RO', type: 'website', images: [{ url: '/foto/share.jpg', width: 1200, height: 630 }] },
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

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
              <img alt="Automarc Service, prima pagină" height={564} src="/logo.svg" width={2000} />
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
              <h2>ITP și service auto</h2>
              <Address of="service" />
              <p>
                <Tel to={phones.itp}>ITP: </Tel>
              </p>
              <p>
                <Tel to={phones.service}>Service: </Tel>
              </p>
            </div>
            <div>
              <h2>Magazin de piese</h2>
              <Address of="shop" />
              <p>
                <Tel to={phones.shop}>Magazin: </Tel>
              </p>
              <p>
                <Mail to={emails.office} />
              </p>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul>
                {menu.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
                <li>
                  <Out href={privacy}>Politică de confidențialitate</Out>
                </li>
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-⁠ul oficial: <a href={official}>www.automarc.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
