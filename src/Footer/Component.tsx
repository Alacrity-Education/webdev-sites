import React from 'react'

import { getFooter, getNav } from '@/site/data'
import { A, Tel } from '@/site/ui'
import { OFFICIAL_SITE, SITE_NAME } from '@/utilities/siteMetadata'

/** The columns are the header's groups; a group inside a group shrinks to one link. */
export async function Footer() {
  const [{ items }, { links }] = await Promise.all([getNav(), getFooter()])
  const single = items.filter((i) => !i.children)
  const columns = [...items.filter((i) => i.children), { label: 'Noutăți și contact', children: single }]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {columns.map((c) => (
            <nav aria-label={`${c.label}, în subsol`} key={c.label}>
              <h2>{c.label}</h2>
              <ul>
                {c.children!.map((l) => (
                  <li key={l.label}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-contact">
          <address>
            <strong>{SITE_NAME}</strong>
            <br />
            Str. 1 Decembrie 1918 nr. 1 bis, 910019 Călărași
            <br />
            <Tel n="0242 316 757" />,{' '}
            <a href="mailto:alexandruodobescu@bjcalarasi.ro">alexandruodobescu@bjcalarasi.ro</a>
            <br />
            Cod ISIL: RO-CL-01124
          </address>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>www.bjcalarasi.ro</A>
        </p>
      </div>
    </footer>
  )
}
