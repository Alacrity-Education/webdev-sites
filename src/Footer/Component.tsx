import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Head office, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>
              <strong>{c.company}</strong>
              {joined(c.address)}
              <br />
              {c.post}
            </p>
            <p>
              Telefon: <Md>{`[${c.phone}](${c.phoneHref})`}</Md>
              <br />
              Fax: {c.fax}
              <br />
              E-mail: <Md>{`[${c.email}](mailto:${c.email})`}</Md>
            </p>
            <p>Pentru program, sunați înainte.</p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} className="footer-group" key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.children!.map((l) => (
                    <li key={l.label}>
                      <A href={(l as MenuLink).href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
        <p className="footer-notice">
          <A href="/">Prima pagină</A> <A href="/despre-noi">Despre noi</A>
          <span>
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>www.romservice.ro</A>
          </span>
        </p>
      </div>
    </footer>
  )
}
