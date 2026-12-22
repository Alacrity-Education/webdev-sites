import React from 'react'

import { SmartLink, type Action } from '@/blocks/Site/shared'
import { data } from '@/data'
import { getMenu } from '@/Header/getMenu'
import type { MenuLink } from '@/Header/SiteMenu'
import { noBreak } from '@/utilities/noBreak'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

type FooterData = { address: string; contact: Action[]; links: Action[] }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.label + l.href}>
        <SmartLink {...l} />
      </li>
    ))}
  </ul>
)

/** Repeats the header's groups, one column each. */
export async function Footer() {
  const footer = (await data.findGlobal({ slug: 'footer' })) as unknown as FooterData
  const groups = (await getMenu()).filter((item) => item.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <span className="mark" aria-hidden="true" />
          <address>
            <strong>Liceul de Arte „Hariclea Darclée” Brăila</strong>
            {noBreak(footer.address)}
          </address>
          <Links links={footer.contact} />
        </div>
        <nav className="footer-grid" aria-label="Harta site-ului">
          {groups.map(({ label, children }) => (
            <div key={label}>
              <h2>{label}</h2>
              <Links links={children as MenuLink[]} />
            </div>
          ))}
          <div>
            <h2>Alte legături</h2>
            <Links links={footer.links} />
          </div>
        </nav>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={OFFICIAL_SITE}>darclee.weebly.com</a>
        </p>
      </div>
    </footer>
  )
}
