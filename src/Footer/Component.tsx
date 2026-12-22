import React from 'react'

import { getNav } from '@/site/data'
import { noBreak } from '@/site/text'
import type { LinkItem, NavGroup, NavItem } from '@/site/types'
import { A, Gate } from '@/site/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

const Links: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul>
    {items.map((l) => (
      <li key={l.label}>
        <A href={l.href}>{noBreak(l.label)}</A>
      </li>
    ))}
  </ul>
)
const isGroup = (c: LinkItem | NavGroup): c is NavGroup => 'children' in c

const Group: React.FC<{ item: NavItem }> = ({ item }) => (
  <nav aria-label={`${item.label}, în subsol`}>
    <h2>{item.label}</h2>
    <Links items={item.children!.filter((c): c is LinkItem => !isGroup(c))} />
    {item.children!.filter(isGroup).map((g) => (
      <details key={g.label}>
        <summary>{g.label}</summary>
        <Links items={g.children} />
      </details>
    ))}
  </nav>
)

/** The same groups as the header, in the same order. */
export async function Footer() {
  const { items } = await getNav()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Gate />
            <address>
              <strong>Școala Populară de Arte „Tudor Jarda”</strong>
              <br />
              {noBreak('Str. Fabricii de Zahăr nr. 51')}
              <br />
              400624 Cluj-Napoca
              <br />
              <a href="tel:+40364736694">{noBreak('0364 736 694')}</a>
              <br />
              <a href="mailto:scoaladeartecluj@yahoo.com">scoaladeartecluj@yahoo.com</a>
            </address>
            <ul>
              {items
                .filter((i) => i.href)
                .map((i) => (
                  <li key={i.label}>
                    <A href={i.href!}>{i.label}</A>
                  </li>
                ))}
            </ul>
          </div>
          {items
            .filter((i) => i.children)
            .map((i) => (
              <Group item={i} key={i.label} />
            ))}
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; {noBreak('site-ul')} oficial:{' '}
          <A href={OFFICIAL_SITE}>www.scoaladearte.ro</A>
        </p>
      </div>
    </footer>
  )
}
