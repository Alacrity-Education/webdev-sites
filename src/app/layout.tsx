import type { Metadata, Viewport } from 'next'
import { Jost } from 'next/font/google'
import React from 'react'
import { Address, Hours, Mail, Tel } from '@/components/Bits'
import { SiteMenu } from '@/components/SiteMenu'
import { company, official } from '@/site/company'
import { menu } from '@/site/menu'
import { pageMeta } from '@/site/meta'
import './globals.css'
import './site-menu.css'

const font = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://autodom.webdev.alacrity.ro'),
  ...pageMeta(
    'Auto-Dom',
    'Reparații mecanice, electrice, tinichigerie și vopsitorie la Luduș, str. Plopilor nr. 19. Programări: 0746 133 450.',
    'Auto-Dom: service auto în Luduș, jud. Mureș',
  ),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#223d8c' }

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
              <img alt="Auto-Dom, prima pagină" height={118} src="/logo.svg" width={210} />
            </a>
            <SiteMenu cta={{ label: `Sunați: ${company.service.show}`, href: company.service.href }} items={menu} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap cols">
            <div>
              <h2>Auto-Dom</h2>
              <Address />
              <p>
                <Tel to={company.service}>Service: </Tel>
                <br />
                <Tel to={company.desk}>Telefon/fax: </Tel>
                <br />
                <Mail to={company.serviceMail} />
              </p>
            </div>
            <div>
              <h2>Program</h2>
              <Hours />
            </div>
            <div>
              <h2>Pagini</h2>
              <ul>
                {menu.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap note">
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-⁠ul oficial: <a href={official}>auto-dom.ro</a>
            </p>
            <p>Fotografii: auto-dom.ro, Marius Popa</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
