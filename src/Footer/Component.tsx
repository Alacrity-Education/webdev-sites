import React from 'react'

import { resolveLinkHref } from '@/components/Link'
import { Lant } from '@/palat/Disc'
import { A } from '@/palat/Text'
import type { Footer as FooterType } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'

export async function Footer() {
  const footer = (await getCachedGlobal('footer', 1)()) as FooterType
  return (
    <footer className="subsol">
      <div className="subsol-lant">
        <Lant figuri={24} />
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
          {(footer.navColumns ?? []).map((col) => (
            <nav key={col.title} aria-label={col.title ?? undefined}>
              <h2>{col.title}</h2>
              <ul>
                {(col.links ?? []).map(({ link }) => (
                  <li key={link.label}>
                    <A href={resolveLinkHref(link) ?? '/'}>{link.label}</A>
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
