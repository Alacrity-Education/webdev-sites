import React from 'react'
import { A, Mail, Tel, Wordmark } from '@/components/ui'
import { getFooter, getMenu, getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action } from '@/types'

const t = UI.ro

/** The firm's address, every unit's phone, the menu again and the notice. */
export async function Footer() {
  const [site, menu, footer] = [await getSite(), await getMenu(), await getFooter()]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Wordmark name={site.name} />
            <address>
              {[site.company, ...site.address].map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </div>
          <div>
            <h2>{t.phone}</h2>
            <ul className="phones">
              <li>
                <span>{t.office}</span> <Tel number={site.phone} />
              </li>
              {site.units
                .filter((u) => u.phones[0] !== site.phone)
                .map((u) => (
                  <li key={u.id}>
                    <span>
                      {u.name.replace(/^(Restaurantul|Pensiunea) /, '')}
                    </span> <Tel number={u.phones[0]!} />
                  </li>
                ))}
            </ul>
            <p>Kaviar și Zori de Zi: numere publicate în 2009–2010.</p>
            <p>
              <Mail address={site.email} />
            </p>
          </div>
          <nav aria-label={t.footerMenu}>
            <h2>{t.footerMenu}</h2>
            <ul>
              {[{ label: t.home, href: site.home }, ...(menu.items as Action[]), menu.cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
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
