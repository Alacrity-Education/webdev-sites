import React from 'react'

import { getFooter, getNav } from '@/bjg/data'
import type { LinkItem } from '@/bjg/types'
import { A } from '@/bjg/ui'
import { OFFICIAL_SITE, SITE_NAME } from '@/utilities/siteMetadata'

/** Repeats the menu, one column per group. */
export async function Footer() {
  const [{ items, cta }, { links }] = await Promise.all([getNav(), getFooter()])
  const single = items.filter((i) => i.href) as LinkItem[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <strong>{SITE_NAME}</strong>
            <br />
            Șos. București nr. 53, 080302 Giurgiu
            <br />
            <a href="tel:+40246212346">0246 212 346</a>
            <br />
            <a href="mailto:bibliotecagr@yahoo.com">bibliotecagr@yahoo.com</a>
            <br />
            Cod ISIL: RO-GR-0182
          </address>
          <ul>
            {[...single, cta, ...links].map((l) => (
              <li key={l.label}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-grid">
          {items
            .filter((i) => i.children)
            .map((i) => (
              <nav aria-label={`${i.label}, în subsol`} key={i.label}>
                <h2>{i.label}</h2>
                <ul>
                  {i
                    .children!.flatMap((c) => ('children' in c ? c.children : [c as LinkItem]))
                    .map((l) => (
                      <li key={l.label}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>www.bjgiurgiu.ro</A>
        </p>
      </div>
    </footer>
  )
}
