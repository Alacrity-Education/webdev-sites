import Link from 'next/link'
import React from 'react'

import { citesteMeniul } from '@/Header/meniu'
import { SITE_OFICIAL, tipo } from '@/site/Text'

/** Contact, the menu's groups, then the unofficial-site notice. */
export async function Footer() {
  const { items } = await citesteMeniul()
  const simple = items.filter((i) => !i.children)
  return (
    <footer className="subsol">
      <div className="container subsol-coloane">
        <address>
          <img src="/logo-alb.svg" alt="Asociația de Dezvoltare Intercomunitară Eco-Metropolitan Cluj" width={1301} height={195} loading="lazy" />
          B-dul 21 Decembrie 1989 {tipo('nr. 108')}<br />400124 Cluj-Napoca<br />
          Telefon: <a href="tel:+40364883063">0364 883 063</a><br />
          Sesizări: <a href="tel:+40770247631">0770 247 631</a><br />
          <a href="mailto:office@ecometropolitancluj.ro">office@ecometropolitancluj.ro</a><br />
          Luni–joi 7:30–16:00<br />Vineri 7:30–13:30
        </address>
        {items.filter((i) => i.children).map((g) => (
          <nav key={g.label} aria-label={g.label}>
            <h2>{g.label.replace('/', '/​')}</h2>
            <ul>{g.children!.map((l) => <li key={l.href}><Link href={l.href}>{tipo(l.label)}</Link></li>)}</ul>
          </nav>
        ))}
        <nav aria-label="Alte pagini">
          <h2>Alte pagini</h2>
          <ul>
            <li><Link href="/">Acasă</Link></li>
            {simple.map((l) => <li key={l.href}><Link href={l.href!}>{l.label}</Link></li>)}
            <li><a href="https://www.facebook.com/adiecometropolitan">Facebook<span aria-hidden="true"> ↗</span><span className="ascuns"> (pe alt site)</span></a></li>
          </ul>
        </nav>
      </div>
      <div className="container neoficial">
        <p>
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={SITE_OFICIAL}>www.ecometropolitancluj.ro</a>
        </p>
      </div>
    </footer>
  )
}
