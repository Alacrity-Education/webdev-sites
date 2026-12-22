import React from 'react'

import { getNav } from '@/car/data'
import type { LinkItem } from '@/car/types'
import { A } from '@/car/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

/** Repeats the menu's groups; items without a group share the last column. */
export async function Footer() {
  const { items, cta } = await getNav()
  const groups = items
    .filter((i) => i.children)
    .map((i) => ({
      label: i.label,
      links: i.children!.flatMap((c) => ('children' in c ? c.children : [c as LinkItem])),
    }))
  const last = groups[groups.length - 1]!
  last.links = [...items.filter((i) => i.href), cta].map((i) => i as LinkItem).concat(last.links)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {groups.map((g) => (
            <nav aria-label={`${g.label}, în subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <address>
          <strong>Clubul Alpin Român</strong>, Bd. Regina Elisabeta nr. 35, etaj 1, ap. 7, sector 5,
          București. Cod fiscal 7596220.{' '}
          <a href="mailto:contact@clubulalpinroman.ro">contact@clubulalpinroman.ro</a>,{' '}
          <A href="https://www.facebook.com/clubulalpinroman/">Facebook</A>
        </address>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>clubulalpinroman.ro</A>
        </p>
      </div>
    </footer>
  )
}
