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
          Propunere de redesign realizată de Alacrity. Site neoficial; site-urile oficiale:{' '}
          <a href="https://ionirimescu.wordpress.com">Muzeul Ion Irimescu</a>,{' '}
          <a href="https://mihailsadoveanu.wordpress.com">Casa Sadoveanu</a>,{' '}
          <a href="https://galeriaoamenilordeseama.wordpress.com">Galeria Oamenilor de Seamă</a>. Pentru Muzeul
          Apelor vedeți <Link href="/contact">pagina de contact</Link>.
        </span>
      </p>
    </div>
  </footer>
)
