import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The firm's data, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string; anpc: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Company>('company')])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => i.href)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo />
          <address>
            <strong>{c.legalName}</strong>
            <br />
            {c.address}, {c.town}
            <br />
            CUI {c.cui}, Reg.&nbsp;Com.&nbsp;{c.register}
          </address>
          <p>
            Mobil <a href={tel(c.mobile)}>{c.mobile}</a>
            <br />
            Tel./fax <a href={tel(c.phone)}>{c.phone}</a>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {(g.children as MenuLink[]).map((l) => (
                  <li key={l.href}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {single.map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
              <li>
                <A href={f.anpc}>ANPC</A>
              </li>
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
