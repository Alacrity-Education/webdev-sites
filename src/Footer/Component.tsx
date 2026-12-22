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
          <strong>Clubul Copiilor Lugoj</strong>
          <br />
          Strada Comuna din Paris nr.&nbsp;5
          <br />
          Lugoj, județul Timiș
          <br />
          <a href="tel:+40256351512">0256 351 512</a>
          <br />
          <a href="mailto:clubulcopiilorlugoj@gmail.com">clubulcopiilorlugoj@gmail.com</a>
          <br />
          <A href="https://www.facebook.com/cclugoj/">Facebook</A>
        </address>
        {navColumns.map((c) => (
          <nav key={c.title} aria-label={`${c.title}, subsol`}>
            <h2>{c.title}</h2>
            <ul className={c.links.length > 8 ? 'doua' : undefined}>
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
        <a href="http://clubulcopiilorlugoj.ro">clubulcopiilorlugoj.ro</a>
      </p>
    </footer>
  )
}
