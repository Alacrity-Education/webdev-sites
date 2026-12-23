import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel, whatsapp } from '@/utilities/siteMetadata'

/** The same groups as the menu, then the shop's address. */
export async function Footer() {
  const [{ notice }, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getCompany()])
  const group = nav.items.find((i) => i.children)!
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <p>
              {c.street}
              <br />
              {c.city}, {c.county}
              <br />
              {c.detail}
            </p>
            <p>
              <a className="phone" href={tel(c.phone)}>
                {c.phone}
              </a>
              <a className="phone" href={whatsapp(c.phone, 'Bună ziua! Sunt interesat de un produs de pe pagina dvs.')}>
                WhatsApp
              </a>
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
              <a className="phone" href="https://www.facebook.com/kafeti.mobila">
                Facebook
              </a>
            </p>
          </div>
          <nav aria-label={group.label} className="footer-products">
            <h2>{group.label}</h2>
            {list(group.children as MenuLink[])}
          </nav>
          <nav aria-label="Informații">
            <h2>Informații</h2>
            {list(nav.items.filter((i) => i.href) as MenuLink[])}
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>kafeti.ro</a>
        </p>
      </div>
    </footer>
  )
}
