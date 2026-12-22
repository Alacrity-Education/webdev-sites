import React from 'react'
import { A, Phones } from '@/components/ui'
import { getFooter, getMenu, getSite } from '@/data/site'
import { UI } from '@/i18n'

const t = UI.ro

/** Contact details, the menu again and the notice. */
export async function Footer() {
  const [site, menu, footer] = [await getSite(), await getMenu(), await getFooter()]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={site.name} height={site.logo.height} src={site.logo.light} width={site.logo.width} />
          </div>
          <div>
            <address>
              {site.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <Phones phones={site.phones} />
            <p>
              <a className="mail" href={`mailto:${site.emails[0]}`}>
                {site.emails[0]}
              </a>
            </p>
          </div>
          <nav aria-label={t.footerMenu}>
            <h2>{t.footerMenu}</h2>
            <ul>
              {[...menu.items, menu.cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-note">
          {footer.notice} <A href={site.official}>{site.officialLabel}</A>
        </p>
      </div>
    </footer>
  )
}
