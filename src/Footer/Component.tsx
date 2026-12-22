import React from 'react'

import { getFooter, getNav } from '@/bjdb/data'
import type { LinkItem, NavGroup } from '@/bjdb/types'
import { A } from '@/bjdb/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

const Column: React.FC<{ group: NavGroup }> = ({ group }) => (
  <nav aria-label={`${group.label}, în subsol`}>
    <h2>{group.label}</h2>
    <ul>
      {group.children.map((l) => (
        <li key={l.label}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Repeats the menu. "Despre noi" is long, so each of its groups is a column of its own. */
export async function Footer() {
  const [{ items }, { links }] = await Promise.all([getNav(), getFooter()])
  const groups = items
    .filter((i) => i.children)
    .flatMap((i, n): NavGroup[] =>
      n === 0
        ? (i.children as NavGroup[])
        : [
            {
              label: i.label,
              children: i.children!.flatMap((c) => ('children' in c ? c.children : [c as LinkItem])),
            },
          ],
    )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {groups.map((g) => (
            <Column group={g} key={g.label} />
          ))}
        </div>
        <div className="footer-contact">
          <address>
            <strong>Biblioteca Județeană „Ion Heliade Rădulescu” Dâmbovița</strong>
            <br />
            Strada Stelea nr. 2, 130018 Târgoviște, Dâmbovița
            <br />
            <a href="tel:+40245612316">0245 612 316</a>,{' '}
            <a href="mailto:office@bjdb.ro">office@bjdb.ro</a>
            <br />
            Cod ISIL: RO-DB-0191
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
          <A href={OFFICIAL_SITE}>www.bjdb.ro</A>
        </p>
      </div>
    </footer>
  )
}
