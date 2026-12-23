import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL, SITE_NAME } from '@/utilities/siteMetadata'

type Group = { label: string; children: MenuLink[] }

/** Contact details, the products and services of the original footer, and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav, { groups }] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header'), getGlobal<{ groups: Group[] }>('footer')])
  const pages: Group = { label: SITE_NAME, children: nav.items as MenuLink[] }
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>{joined(c.address)}</p>
            <p>
              <Md>{`[${c.phone}](${c.phoneHref})`}</Md>
              {c.mobiles.map((m) => (
                <React.Fragment key={m.href}>
                  <br />
                  <a href={m.href}>{m.label}</a>
                </React.Fragment>
              ))}
            </p>
            <p>
              <Md>{`[${c.orders}](mailto:${c.orders})`}</Md>
              <br />
              <Md>{`[${c.email}](mailto:${c.email})`}</Md>
            </p>
          </address>
          {[pages, ...groups].map((g) => (
            <nav aria-label={`${g.label}, subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>abctranserv.ro</A>
        </p>
      </div>
    </footer>
  )
}
