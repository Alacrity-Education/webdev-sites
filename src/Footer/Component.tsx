import React from 'react'

import { resolveLinkHref } from '@/components/Link'
import { citesteMeniul } from '@/Header/meniu'
import { Lant } from '@/palat/Lant'
import { A } from '@/palat/Text'
import type { Footer as FooterType } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'

/** The menu's groups as columns, then the column in content/globals/footer.json. */
export async function Footer() {
  const footer = (await getCachedGlobal('footer', 1)()) as FooterType
  const { elemente } = await citesteMeniul()
  const coloane = [
    ...elemente.flatMap((e) => (e.linkuri ? [{ titlu: e.label, linkuri: e.linkuri }] : [])),
    ...(footer.navColumns ?? []).map((c) => ({
      titlu: c.title,
      linkuri: (c.links ?? []).map(({ link }) => ({ href: resolveLinkHref(link) ?? '/', label: link.label })),
    })),
  ]
  return (
    <footer className="subsol">
      <div className="subsol-lant">
        <Lant figuri={60} />
      </div>
      <div className="subsol-corp">
        <div className="container subsol-coloane">
          <address>
            <strong>Palatul Copiilor Bacău</strong>
            Str. Oituz nr. 24, 600266 Bacău
            <br />
            Telefon și fax: <a href="tel:+40234515020">0234 515 020</a>
            <br />
            <a href="mailto:director@palatulcopiilorbacau.ro">director@palatulcopiilorbacau.ro</a>
          </address>
          {coloane.map((c) => (
            <nav key={c.titlu} aria-label={c.titlu}>
              <h2>{c.titlu}</h2>
              <ul>
                {c.linkuri.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="container neoficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href="https://www.palatulcopiilorbacau.ro">www.palatulcopiilorbacau.ro</a>
        </p>
      </div>
    </footer>
  )
}
