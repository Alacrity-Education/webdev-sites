import React from 'react'

import footer from '../../content/globals/footer.json'
import { getMenu } from './getMenu'
import { Go } from './Go'
import { Mark } from './Mark'
import { SourceNote } from './SourceNote'

/** Repetă grupele din meniu; „Secții muzeale” ocupă primul rând, cu câte o coloană pe grupă. */
export const SiteFooter = async () => {
  const menu = await getMenu()
  const columns = menu.flatMap(({ label, href, overview, columns }) =>
    !columns
      ? []
      : columns.length > 1
        ? columns.map((c) => ({ title: c.title!, links: c.links }))
        : [{ title: label, links: [{ label: overview ?? label, href }, ...columns[0]!.links] }],
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-id">
          <Mark />
          <p>
            <strong>Complexul Muzeal Bistrița-Năsăud</strong>
            <br />
            {footer.address}
            <br />
            <a href={footer.phoneHref}>{footer.phone}</a>,{' '}
            <a href={`mailto:${footer.email}`}>{footer.email}</a>
          </p>
          <SourceNote what="Date de contact preluate" />
        </div>
        <nav className="footer-nav" aria-label="Harta site-ului">
          {columns.map((c) => (
            <div key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Go {...l} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul className="footer-pages">
            {menu.filter((m) => !m.columns).map((m) => (
              <li key={m.href}>
                <Go href={m.href} label={m.label} />
              </li>
            ))}
            <li>
              <Go href={footer.facebook} label="Facebook" />
            </li>
          </ul>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href="https://cmbn.ro/">cmbn.ro</a> (mutat de pe{' '}
          <a href="https://complexulmuzealbn.ro/">complexulmuzealbn.ro</a>).
        </p>
      </div>
    </footer>
  )
}
