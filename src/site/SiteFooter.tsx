import Link from 'next/link'
import React from 'react'

import header from '../../content/globals/header.json'
import { Mark } from './Bits'
import { Go } from './Go'

/** Repetă grupele din meniu. */
export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="wrap">
      <nav aria-label="Harta site-ului">
        {header.menu.map((g) => (
          <div key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {g.children.map((l) => (
                <li key={l.href}>
                  <Go {...l} />
                </li>
              ))}
              {g.label === 'Contact' && (
                <li>
                  <Link href={header.cta.href}>{header.cta.label}</Link>
                </li>
              )}
            </ul>
          </div>
        ))}
      </nav>
      <p className="unofficial">
        <Mark />
        <span>
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href="https://ionirimescu.wordpress.com">https://ionirimescu.wordpress.com</a>
        </span>
      </p>
    </div>
  </footer>
)
