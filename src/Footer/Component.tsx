import React from 'react'

import { getNav } from '@/site/data'
import { noBreak } from '@/site/text'
import { A } from '@/site/ui'
import { OFFICIAL_SITE, SITE_NAME } from '@/utilities/siteMetadata'

/** The same groups as the header, with every link in view. */
export async function Footer() {
  const { items, cta } = await getNav()
  // Short groups first, so they share one column.
  const groups = items.filter((i) => i.children).sort((a, b) => Number(a.children!.length > 8) - Number(b.children!.length > 8))
  const single = [...items.filter((i) => i.href), cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <h2>{SITE_NAME}</h2>
          <address>
            {noBreak('Bulevardul Mihai Eminescu nr. 50, Botoșani')}
            <br />
            Telefon: <a href="tel:+40231512589">{noBreak('0231 512 589')}</a>
            <br />
            <a href="mailto:scoalapopularadeartebt@yahoo.com">
              scoalapopularadeartebt
              <wbr />
              @yahoo.com
            </a>
          </address>
          <ul>
            {single.map((l) => (
              <li key={l.label}>
                <A href={l.href!}>{noBreak(l.label)}</A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-groups">
          {groups.map((g) => (
            <nav aria-label={`${g.label}, în subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children!.map((l) => (
                  <li key={l.label}>
                    <A href={l.href}>{noBreak(l.label)}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; {noBreak('site-ul')} oficial:{' '}
          <A href={OFFICIAL_SITE}>scoaladeartebotosani.ro</A>
        </p>
      </div>
    </footer>
  )
}
