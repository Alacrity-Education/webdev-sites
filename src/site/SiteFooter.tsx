import Link from 'next/link'
import React from 'react'

import footer from '../../content/globals/footer.json'
import { Mark } from './Mark'

export const SiteFooter: React.FC = () => (
  <footer className="site-footer">
    <div className="wrap site-footer-grid">
      <div className="footer-id">
        <Mark />
        <p>
          Complexul Muzeal Bistrița-Năsăud
          <br />
          {footer.address}
        </p>
        <p>
          <a href={footer.phoneHref}>{footer.phone}</a>
          <br />
          <a href={`mailto:${footer.email}`}>{footer.email}</a>
        </p>
      </div>
      {footer.columns.map((c) => (
        <nav key={c.title} aria-label={c.title}>
          <h2>{c.title}</h2>
          <ul>
            {c.links.map((l) => (
              <li key={l.href}>
                {l.href.startsWith('/') ? (
                  <Link href={l.href}>{l.label}</Link>
                ) : (
                  <a href={l.href}>{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
    <div className="wrap unofficial">
      <p>
        Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
        <a href="https://cmbn.ro/">cmbn.ro</a> (mutat de pe{' '}
        <a href="https://complexulmuzealbn.ro/">complexulmuzealbn.ro</a>).
      </p>
    </div>
  </footer>
)
