import React from 'react'

import { getFooter, getNav } from '@/bjt/data'
import { A } from '@/bjt/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

/** The columns are the header's groups; a group inside a group shrinks to one link. */
export async function Footer() {
  const [{ items }, { social }] = await Promise.all([getNav(), getFooter()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {items.map(
            (item) =>
              item.children && (
                <nav aria-label={`${item.label}, în subsol`} key={item.label}>
                  <h2>{item.label}</h2>
                  <ul>
                    {item.children.map((l) => (
                      <li key={l.label}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                  </ul>
                </nav>
              ),
          )}
        </div>
        <div className="footer-contact">
          <address>
            <strong>Biblioteca Județeană „Panait Cerna” Tulcea</strong>
            <br />
            Str. Isaccei nr. 16A, 820165 Tulcea
            <br />
            <a href="tel:+40240513833">0240 513 833</a>,{' '}
            <a href="mailto:bjt@tulcealibrary.ro">bjt@tulcealibrary.ro</a>
            <br />
            Cod ISIL: RO-TL-0134
          </address>
          <ul className="social">
            {[
              { label: 'Contact', href: '/contact' },
              { label: 'Confidențialitate', href: '/confidentialitate' },
              ...social,
            ].map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>tulcealibrary.ro</A>
        </p>
      </div>
    </footer>
  )
}
