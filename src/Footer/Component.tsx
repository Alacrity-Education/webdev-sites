import React from 'react'
import { A, Phones } from '@/components/ui'
import { getFooter, getMenu, getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action } from '@/types'

const t = UI.ro

const Column = ({ title, links }: { title: string; links: Action[] }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact details, the menu again, the documents on the official website and the notice. */
export async function Footer() {
  const [site, menu, footer] = [await getSite(), await getMenu(), await getFooter()]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={site.name} height={site.logo.height} src={site.logo.src} width={site.logo.width} />
          </div>
          <div>
            <address>
              {site.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <Phones phones={site.phones} />
            <p>
              <a className="mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <Column links={[...(menu.items as Action[]), menu.cta, ...footer.pages]} title={t.footerMenu} />
          <Column links={footer.official} title={t.documents} />
        </div>
        <p className="footer-note">
          {footer.notice} <A href={site.official}>{site.officialLabel}</A>
        </p>
      </div>
    </footer>
  )
}
