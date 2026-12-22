import React from 'react'

import { getFooter, getNav } from '@/site/data'
import { A } from '@/site/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

/** The header's groups, then its single links together, then the social pages. */
export async function Footer() {
  const [{ items }, { social }] = await Promise.all([getNav(), getFooter()])
  const columns = [
    ...items.flatMap((i) => (i.children ? [{ label: i.label, links: i.children }] : [])),
    {
      label: 'Ordinul și Straja',
      links: items.flatMap((i) => (i.href ? [{ label: i.label, href: i.href }] : [])),
    },
    { label: 'În afara site-ului', links: social },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {columns.map((c) => (
            <nav aria-label={`${c.label}, în subsol`} key={c.label}>
              <h2>{c.label}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <address>
          <strong>Asociația „Ordinul Cavalerilor de Mediaș”</strong>
          <br />
          <a href="mailto:ocm@ordinulcavalerilordemedias.ro">ocm@ordinulcavalerilordemedias.ro</a>
        </address>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>ordinulcavalerilordemedias.ro</A>
        </p>
      </div>
    </footer>
  )
}
