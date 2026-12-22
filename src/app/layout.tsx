import type { Metadata, Viewport } from 'next'
import { Barlow, Raleway } from 'next/font/google'
import React from 'react'
import { Address, MapLink, Out, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official, pages } from '@/site/company'
import { menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const text = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--text' })
/** Only for the name in the header, which the firm writes in this font. */
const name = Raleway({ subsets: ['latin'], weight: '700', variable: '--name' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://denafel.webdev.alacrity.ro'),
  ...pageMeta(
    'Denafel: stație ITP și tahografe, Slatina',
    'Inspecție tehnică periodică, service pentru tahografe și reglat direcții la Slatina, Str. Constructorului nr. 3. Telefon 0728 072 840.',
  ),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#22aadd' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${text.variable} ${name.variable}`} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Săriți la conținut
        </a>
        <header className="top">
          <div className="strip">
            <div className="wrap">
              <a href="/contact#adresa">
                Str. Constructorului <span className="nb">nr. 3</span>
                <span className="far">, Slatina</span>
              </a>
              <Tel>
                <span className="far">Telefon: </span>
              </Tel>
            </div>
          </div>
          <div className="wrap bar">
            <a className="logo" href="/">
              <b>Denafel</b>
              <span>
                Stație ITP și tahografe<span className="far">, Slatina</span>
              </span>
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
              <h2>{company.legal}</h2>
              <Address />
              <p>
                <MapLink />
              </p>
            </div>
            <div>
              <h2>Contact</h2>
              <ul>
                <li>
                  <Tel>Telefon: </Tel>
                </li>
                <li>
                  Fax: <span className="nb">{company.fax.show}</span>
                </li>
                {company.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`}>{e}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Pagini</h2>
              <ul>
                <li>
                  <a href="/">Acasă</a>
                </li>
                <li>
                  <a href="/tahografe">Tahografe</a>
                </li>
                <li>
                  <a href="/#reglat-directii">Reglat direcții</a>
                </li>
                <li>
                  <a href="/contact">Contact</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Inspecție tehnică periodică</h2>
              <ul>
                <li>
                  <a href="/itp">La cât timp se face ITP</a>
                </li>
                <li>
                  <Out href={pages.law}>Legislație ITP</Out>
                </li>
                <li>
                  <Out href={pages.papers}>Acte necesare ITP</Out>
                </li>
                <li>
                  <Out href={pages.validity}>Verifică valabilitatea ITP</Out>
                </li>
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-⁠ul oficial:{' '}
              <a href={official}>www.denafel.ro</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
