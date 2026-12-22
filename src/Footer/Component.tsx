import Link from 'next/link'
import React from 'react'

import { citesteMeniul } from '@/Header/meniu'
import { cluburi, domenii } from '@/site/date'
import { SITE_OFICIAL, TELEFON, tipo } from '@/site/Text'

/** Towers and flags from the Palace's emblem, standing on the edge of the footer. */
const Cetate = () => (
  <svg className="cetate" viewBox="0 -24 386 144" aria-hidden="true">
    <path className="cetate-turn" d="M0 120V88h34V62l22-34 22 34v26h20V52l6 8 6-8 6 8 6-8 6 8 6-8 6 8 6-8v36h18V44l25-40 25 40v44h22V66l24-30 24 30v22h16V58h50v30h36v32z" />
    <path className="cetate-gol" d="M50 74a6 8 0 0 1 12 0v12H50zM110 76a6 8 0 0 1 12 0v12h-12zM126 76a6 8 0 0 1 12 0v12h-12zM182 60a7 9 0 0 1 14 0v16h-14zM256 76a6 8 0 0 1 12 0v12h-12zM311 68h10v12h-10zM329 68h10v12h-10z" />
    <path className="cetate-flamura" d="M56 28V8c12-6 18 4 34-2-6 5-6 8-2 12-12 4-20-4-32 2M189 6v-22c12-6 18 4 34-2-6 5-6 8-2 12-12 4-20-4-32 2M260 38V18c10-5 16 3 30-2-5 4-5 7-2 11-10 3-18-4-28 1" />
  </svg>
)

/** Contact, the menu's groups, then the unofficial-site notice. */
export async function Footer() {
  const { items, cta } = await citesteMeniul()
  const grupuri = items.filter((i) => i.children)
  const legaturi = (g: (typeof grupuri)[number]) => {
    const simple = g.children!.filter((c) => 'href' in c)
    if (g.label === 'Palatul Copiilor') return [...simple, ...domenii.map((d) => ({ label: d.scurt, href: `/cercuri#${d.id}` }))]
    if (g.label === 'Cluburile Copiilor') return [...simple, ...cluburi.map((c) => ({ label: c.nume, href: `/cluburi/${c.slug}` }))]
    return simple
  }
  return (
    <footer>
      <div className="container"><Cetate /></div>
      <div className="subsol">
        <div className="container subsol-coloane">
          <address>
            <strong>Palatul Copiilor Craiova</strong>
            {tipo('Strada Simion Bărnuțiu nr. 20')}<br />200382 Craiova, județul Dolj<br />
            Telefon și fax: <a href="tel:+40351413110">{TELEFON}</a><br />
            <a href="mailto:pccraiova@gmail.com">pccraiova@gmail.com</a><br />
            <Link href="/contact">Contact</Link><br />
            <Link href={cta.href}>{cta.label}</Link>
          </address>
          {grupuri.map((g) => (
            <nav key={g.label} aria-label={g.label}>
              <h2>{g.label}</h2>
              <ul>{legaturi(g).map((l) => <li key={l.href + l.label}><Link href={l.href}>{tipo(l.label)}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="container neoficial">
          <p>
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
            <a href={SITE_OFICIAL}>palatulcopiilorcraiova.ro</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
