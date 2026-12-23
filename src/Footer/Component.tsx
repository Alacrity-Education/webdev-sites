import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; slogan: string; address: string[]; notice: string }

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo light />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {nav.items.map(
            (group) =>
              group.children && (
                <nav aria-label={group.label} key={group.label}>
                  <h2>{group.label}</h2>
                  <ul>
                    {(group.children as MenuLink[]).map((l) => (
                      <li key={l.href}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                  </ul>
                </nav>
              ),
          )}
        </div>
        <p className="slogan">{f.slogan}</p>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
