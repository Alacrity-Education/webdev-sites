import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'
import { Address, Out, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official, pages } from '@/site/company'
import { booking, menu } from '@/site/menu'
import { photos } from '@/site/photos'
import './globals.css'
import './site-menu.css'

const font = Archivo({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '800'], variable: '--font' })
const title = 'AD Paneuro: service auto, ITP și piese, Pitești'
const description =
  'Service auto multimarcă, stație ITP și piese auto la Pitești, A1, km 107, ieșirea Catanele. Programări service: 0747 054 530.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://adpaneuro.webdev.alacrity.ro'),
  title: { default: title, template: '%s | AD Paneuro' },
  description,
  openGraph: { title, description, locale: 'ro_RO', type: 'website', images: [{ url: photos.curte.src, width: 960, height: 463 }] },
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#313e80' }

const phones = [
  { label: 'Service', to: company.service },
  { label: 'ITP', to: company.itp },
  { label: 'Piese', to: company.parts },
]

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
              <p>Mașina ta: prioritatea noastră</p>
              <ul>
                {phones.map((p) => (
                  <li key={p.label}>
                    <Tel to={p.to}>
                      <span className="sr">Sunați: </span>
                      <span className="what">{p.label} </span>
                    </Tel>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap bar">
            <a className="logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="AD Paneuro, prima pagină" height={461} src="/logo.svg" width={527} />
            </a>
            <SiteMenu cta={booking} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>AD Paneuro</h2>
              <Address />
              <p>
                <a href="/contact#harta">Cum ajungeți</a>
              </p>
            </div>
            <div>
              <h2>Telefon</h2>
              <ul>
                <li>
                  <Tel to={company.service}>Programări service: </Tel>
                </li>
                <li>
                  <Tel to={company.itp}>Programări ITP: </Tel>
                </li>
                <li>
                  <Tel to={company.parts}>Piese auto: </Tel>
                </li>
                <li>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul className="pages">
                {[...menu, booking].map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Firma</h2>
              <ul>
                <li>
                  <a href="/despre-noi#servicii">Servicii</a>
                </li>
                <li>
                  <a href="/despre-noi#date-firma">Date firmă</a>
                </li>
                <li>
                  <Out href={pages.terms}>Termeni și condiții</Out>
                </li>
                <li>
                  <Out href="https://anpc.ro/">ANPC</Out>
                </li>
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-⁠ul oficial:{' '}
              <a href={official}>www.adpaneuro.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
