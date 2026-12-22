import React from 'react'

import { getFooter, getNav, getPlaces } from '@/site/data'
import type { LinkItem } from '@/site/types'
import { A, Tel } from '@/site/ui'
import { OFFICIAL_SITE, SITE_NAME } from '@/utilities/siteMetadata'

/** Repeats the menu, group by group, with the address and the required notice. */
export async function Footer() {
  const [{ items }, { links }, places] = await Promise.all([getNav(), getFooter(), getPlaces()])
  const single = items.filter((i): i is LinkItem & { children: undefined } => !i.children)
  const main = places[0]!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={250} loading="lazy" src="/sigla.webp" width={236} />
          <address>
            <strong>{SITE_NAME}</strong>
            <br />
            {main.address}, {main.postcode} Galați
            <br />
            <Tel number={main.phones[0]!.number} />, <a href={`mailto:${main.email}`}>{main.email}</a>
          </address>
          <p>
            Instituție publică de cultură subordonată Consiliului Județean Galați
            <br />
            Cod ISIL: RO-GL-0111
            <br />
            Operator de date cu caracter personal nr. 8258
          </p>
        </div>
        <div className="footer-grid">
          {items.map(
            (g) =>
              g.children && (
                <nav aria-label={`${g.label}, în subsol`} key={g.label}>
                  <h2>{g.label}</h2>
                  <ul>
                    {g.children
                      .flatMap((c) => ('children' in c ? c.children : [c]))
                      .map((l) => (
                        <li key={l.label}>
                          <A href={l.href}>{l.label}</A>
                        </li>
                      ))}
                  </ul>
                </nav>
              ),
          )}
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
          <A href={OFFICIAL_SITE}>www.bvau.ro</A>
        </p>
      </div>
    </footer>
  )
}
