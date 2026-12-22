import React from 'react'

import { getFooter, getNav, getPlaces } from '@/bjbraila/data'
import type { LinkItem } from '@/bjbraila/types'
import { A, Tel } from '@/bjbraila/ui'
import { OFFICIAL_SITE, SITE_NAME } from '@/utilities/siteMetadata'

/** Repeats the menu, group by group, with the address and the required notice. */
export async function Footer() {
  const [{ items }, { links }, places] = await Promise.all([getNav(), getFooter(), getPlaces()])
  const groups = items.filter((i) => i.children) as { label: string; children: LinkItem[] }[]
  const single = items.filter((i): i is LinkItem & { children: undefined } => !i.children)
  const main = places[0]!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={1245} loading="lazy" src="/sigla-alba.svg" width={745} />
            <address>
              <strong>{SITE_NAME}</strong>
              <br />
              {main.address}, 810026 Brăila
              <br />
              Tel. <Tel number={main.phones[0]!.number} />
              <br />
              <a href="mailto:bjpi@bjbraila.ro">bjpi@bjbraila.ro</a>
              <br />
              Cod ISIL: RO-BR-0141
            </address>
          </div>
          {groups.map((g) => (
            <nav aria-label={`${g.label}, în subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children.map((l) => (
                  <li key={l.label}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <ul className="footer-line">
          {[...single, ...links].map((l) => (
            <li key={l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>www.bjbraila.ro</A>
        </p>
      </div>
    </footer>
  )
}
