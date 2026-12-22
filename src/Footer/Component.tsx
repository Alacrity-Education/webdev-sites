import { getFooter } from '@/bjt/data'
import { A } from '@/bjt/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'
import React from 'react'

export async function Footer() {
  const { columns, social } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">Biblioteca Județeană „Panait Cerna” Tulcea</p>
          <address>
            Str. Isaccei nr. 16A, 820165 Tulcea
            <br />
            <a href="tel:+40240513833">0240 513 833</a>
            <br />
            <a href="mailto:bjt@tulcealibrary.ro">bjt@tulcealibrary.ro</a>
          </address>
          <p>Cod ISIL: RO-TL-0134</p>
        </div>
        {[...columns, { title: 'Urmăriți biblioteca', links: social }].map((c) => (
          <nav aria-label={c.title} key={c.title}>
            <h2>{c.title}</h2>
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
      <div className="wrap">
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>tulcealibrary.ro</A>
        </p>
      </div>
    </footer>
  )
}
