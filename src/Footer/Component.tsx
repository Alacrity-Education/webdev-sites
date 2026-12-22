import React from 'react'

import type { CMSLinkType } from '@/components/Link'
import { legatura } from '@/Header/meniu'
import { A } from '@/site/Text'
import { getCachedGlobal } from '@/utilities/getGlobals'

type FooterJson = { navColumns: { title: string; links: { link: CMSLinkType }[] }[] }

export async function Footer() {
  const { navColumns } = (await getCachedGlobal('footer', 1)()) as unknown as FooterJson
  return (
    <footer className="subsol">
      <div className="container subsol-coloane">
        <address>
          <strong>Palatul Copiilor Satu Mare</strong>
          <br />
          Bulevardul Traian nr.&nbsp;20
          <br />
          Satu Mare
          <br />
          <a href="tel:+40361802171">0361 802 171</a>
          <br />
          <a href="tel:+40261768835">0261 768 835</a>
          <br />
          <a href="mailto:palatsm@gmail.com">palatsm@gmail.com</a>
        </address>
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
        <a href="https://palatulcopiilorsatumare.ro">palatulcopiilorsatumare.ro</a>
      </p>
    </footer>
  )
}
