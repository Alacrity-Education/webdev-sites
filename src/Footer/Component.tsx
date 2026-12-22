import React from 'react'

import { SmartLink, type Action } from '@/blocks/School/shared'
import { Mark } from '@/components/Mark'
import { data } from '@/data'
import { getMenu } from '@/Header/getMenu'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

type FooterData = {
  about: string
  contact: Action[]
  official: { title: string; links: Action[] }
}

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <SmartLink {...l} />
      </li>
    ))}
  </ul>
)

/** Repeats the header's menu: one column per group, then the single pages. */
export async function Footer() {
  const footer = (await data.findGlobal({ slug: 'footer' })) as unknown as FooterData
  const menu = await getMenu()
  const groups = menu.filter((item) => item.columns)
  const pages = menu.filter((item) => !item.columns)
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <Mark />
        <p>{footer.about}</p>
        <Links links={footer.contact} />
      </div>
      <nav className="wrap footer-grid" aria-label="Harta site-ului">
        {groups.map(({ label, href, overview, columns }) => (
          <div key={href} className={columns!.length > 1 ? 'is-wide' : undefined}>
            <h2>{label}</h2>
            <Links
              links={[{ label: overview ?? label, href }, ...columns!.flatMap((c) => c.links)]}
            />
          </div>
        ))}
        <div>
          <h2>Școala</h2>
          <Links links={pages} />
        </div>
        <div>
          <h2>{footer.official.title}</h2>
          <Links links={footer.official.links} />
        </div>
      </nav>
      <p className="wrap disclaimer">
        Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
        <a href={OFFICIAL_SITE}>scoaladearteiasi.ro</a>
      </p>
    </footer>
  )
}
