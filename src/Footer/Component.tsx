import Link from 'next/link'
import React from 'react'

import type { MenuLink } from '@/components/SiteMenu'
import { citesteMeniul } from '@/Header/meniu'
import { SITE_OFICIAL, tipo } from '@/site/Text'

/** Contact, the menu's groups, then the unofficial-site notice. */
export async function Footer() {
  const { items } = await citesteMeniul()
  const grupuri = items.filter((i) => i.children)
  const simple = items.filter((i) => !i.children)
  return (
    <footer className="subsol">
      <div className="container subsol-coloane">
        <address>
          <strong>Palatul Copiilor Deva</strong>
          {tipo('Strada Mihai Eminescu nr. 17')}<br />330030 Deva, județul Hunedoara<br />
          Telefon și fax: <a href="tel:+40254215720">0254 215 720</a><br />
          <a href="mailto:pcdeva@gmail.com">pcdeva@gmail.com</a><br />
          Secretariat:<br />luni–joi 8:00–16:30<br />vineri 8:00–14:00
        </address>
        {grupuri.map((g) => (
          <nav key={g.label} aria-label={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {(g.children as MenuLink[]).map((l) => <li key={l.href}><Link href={l.href}>{tipo(l.label)}</Link></li>)}
              {g.label === 'Activități' && simple.map((l) => <li key={l.href}><Link href={l.href!}>{l.label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container neoficial">
        <p>
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={SITE_OFICIAL}>www.palatulcopiilordeva.ro</a>
        </p>
      </div>
    </footer>
  )
}
