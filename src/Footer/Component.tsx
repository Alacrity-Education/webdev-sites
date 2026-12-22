import React from 'react'

import { getNav } from '@/site/data'
import { noBreak } from '@/site/text'
import { A } from '@/site/ui'
import { OFFICIAL_SITE, SITE_NAME } from '@/utilities/siteMetadata'

/** The same groups as the header, with every link in view. */
export async function Footer() {
  const { items } = await getNav()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{SITE_NAME}</h2>
            <address>
              Str. Scării nr. 2, Tulcea
              <br />
              Telefon: <a href="tel:+40240514675">0240 514 675</a>
            </address>
            <p>Departament al Centrului Cultural „Jean Bart” Tulcea.</p>
            <ul>
              {items.map(
                (item) =>
                  item.href && (
                    <li key={item.href}>
                      <A href={item.href}>{item.label}</A>
                    </li>
                  ),
              )}
            </ul>
          </div>
          {items.map(
            (item) =>
              item.children && (
                <nav aria-label={`${item.label}, în subsol`} key={item.label}>
                  <h2>{item.label}</h2>
                  <ul>
                    {item.children
                      .flatMap((c) => ('children' in c ? c.children : [c]))
                      .map((l) => (
                        <li key={l.label}>
                          <A href={l.href}>{noBreak(l.label)}</A>
                        </li>
                      ))}
                  </ul>
                </nav>
              ),
          )}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; {noBreak('site-ul')} oficial:{' '}
          <A href={OFFICIAL_SITE}>scoalapopularatulcea.ro</A>
        </p>
      </div>
    </footer>
  )
}
