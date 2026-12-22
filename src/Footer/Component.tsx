import React from 'react'

import type { CMSLinkType } from '@/components/Link'
import { legatura } from '@/Header/meniu'
import { Coroana } from '@/site/Coroana'
import { A } from '@/site/Text'
import { getCachedGlobal } from '@/utilities/getGlobals'

type FooterJson = { navColumns: { title: string; links: { link: CMSLinkType }[] }[] }

export async function Footer() {
  const { navColumns } = (await getCachedGlobal('footer', 1)()) as unknown as FooterJson
  return (
    <footer className="subsol">
      <div className="container subsol-coloane">
        <div>
          <Coroana className="subsol-coroana" />
          <address>
            <strong>Palatul Copiilor Oradea</strong>
            <br />
            Strada Muzeului nr.&nbsp;2, 410161 Oradea
            <br />
            <a href="tel:+40259464558">0259 464 558</a>
            <br />
            <a href="mailto:pcoradea@gmail.com">pcoradea@gmail.com</a>
          </address>
        </div>
        {navColumns.map((c) => (
          <nav key={c.title} aria-label={`${c.title}, subsol`}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map(({ link }) => {
                const l = legatura(link)
                return (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                )
              })}
            </ul>
          </nav>
        ))}
      </div>
      <p className="container neoficial">
        Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
        <a href="https://www.palatulcopiilororadea.ro">www.palatulcopiilororadea.ro</a>
      </p>
    </footer>
  )
}
