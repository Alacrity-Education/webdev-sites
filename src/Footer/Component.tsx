import React from 'react'
import { Boom } from '@/components/Boom'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Company } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** The phone lines, the groups of the menu, the address and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ title: string; notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Company>('company')])
  const plain = nav.items.filter((i) => !i.children) as MenuLink[]
  return (
    <>
      <Boom water="navy" />
      <footer className="site-footer">
        <div className="wrap">
          <h2 className="footer-title">{f.title}</h2>
          <Phones departments={c.departments} />
          <div className="footer-grid">
            <div className="footer-firm">
              <Logo />
              <p>
                {c.legalName}
                <br />
                {c.address}
              </p>
              <p>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </p>
            </div>
            {nav.items.map((g) =>
              g.children ? (
                <nav aria-label={g.label} className={g.children.some((x) => 'children' in x) ? 'footer-long' : undefined} key={g.label}>
                  <h3>{g.label}</h3>
                  <Links links={g.children.flatMap((x) => ('children' in x ? x.children : [x]))} />
                </nav>
              ) : null,
            )}
            <nav aria-label="Pagini">
              <h3>Pagini</h3>
              <Links links={plain} />
            </nav>
          </div>
          <p className="footer-notice">
            {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
          </p>
        </div>
      </footer>
    </>
  )
}
