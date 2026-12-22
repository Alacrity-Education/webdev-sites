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
          <strong>ADIS Iași</strong>
          Asociația de Dezvoltare Intercomunitară pentru Salubritate Iași<br />
          {tipo('str. Ștefan cel Mare și Sfânt nr. 69, et. 1, cam. 87')}, Iași<br />
          Telefon: <a href="tel:+40332401902">0332 401 902</a><br />
          Fax: <span className="intreg">0332 401 903</span><br />
          <a href="mailto:asociatiaadis@gmail.com">asociatiaadis@gmail.com</a>
        </address>
        {items.filter((i) => i.children).map((g) => (
          <nav key={g.label} aria-label={g.label}>
            <h2>{g.label}</h2>
            <ul>{g.children!.map((l) => <li key={l.href}><Link href={l.href}>{tipo(l.label)}</Link></li>)}</ul>
          </nav>
        ))}
        <nav aria-label="Alte pagini">
          <h2>Alte pagini</h2>
          <ul>
            <li><Link href="/">Acasă</Link></li>
            {simple.map((l) => <li key={l.href}><Link href={l.href!}>{l.label}</Link></li>)}
            <li><a href="https://www.facebook.com/adisiasi/about/">Facebook<span aria-hidden="true"> ↗</span><span className="ascuns"> (pe alt site)</span></a></li>
          </ul>
        </nav>
      </div>
      <div className="container neoficial">
        <p>
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={SITE_OFICIAL}>www.adisiasi.ro</a>
        </p>
      </div>
    </footer>
  )
}
