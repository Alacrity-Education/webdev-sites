import React from 'react'

import { SmartLink, type Action } from '@/blocks/School/shared'
import { Mark } from '@/components/Mark'
import { data } from '@/data'
import { getMenu } from '@/Header/getMenu'
import type { MenuLink } from '@/Header/SiteMenu'
import { noBreak } from '@/utilities/noBreak'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

type FooterData = { about: string; contact: Action[]; pagesTitle: string }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <SmartLink {...l} />
      </li>
    ))}
  </ul>
)

/** The school and its contact details, then the header's menu again, group by group. */
export async function Footer() {
  const footer = noBreak((await data.findGlobal({ slug: 'footer' })) as unknown as FooterData)
  const { items, cta } = await getMenu()
  const groups = items.filter((i) => i.children)
  const pages = items.filter((i) => !i.children) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-school">
          <Mark />
          <p>{footer.about}</p>
          <Links links={footer.contact} />
        </div>
        <nav aria-label="Harta site-ului">
          {groups.map((g) => (
            <div key={g.label} className="is-wide">
              <h2>{g.label}</h2>
              <Links links={g.children!.flatMap((c) => ('children' in c ? c.children : [c]))} />
            </div>
          ))}
          <div>
            <h2>{footer.pagesTitle}</h2>
            <Links links={[...pages, cta]} />
          </div>
        </nav>
      </div>
      <p className="wrap disclaimer">
        Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
        <a href={OFFICIAL_SITE}>scoalapostlicealahipocrate.com</a>
      </p>
    </footer>
  )
}
