import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { type Lang, type Text, ui } from '@/i18n'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** How to reach the firm, the pages and groups of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav, c] = await Promise.all([getGlobal<{ title: Text; notice: Text }>('footer'), getGlobal<Nav>('header'), getGlobal<Company>('company')])
  const { items } = nav[lang]
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href} lang={lang}>
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-firm">
            <h2>{f.title[lang]}</h2>
            <p className="footer-phones">
              {c.phones.map((p) => (
                <a href={tel(p.number)} key={p.number}>
                  {p.number}
                </a>
              ))}
            </p>
            <p>
              {c.emails.map((e) => (
                <React.Fragment key={e}>
                  <a href={`mailto:${e}`}>{e}</a>
                  <br />
                </React.Fragment>
              ))}
            </p>
            <p>
              {c.name}, {joined(c.street)}, {joined(c.town[lang])}
            </p>
          </div>
          <nav aria-label={ui[lang].pages}>
            <div>
              <h2>{ui[lang].pages}</h2>
              {list(items.filter((i) => i.href) as MenuLink[])}
            </div>
            {items
              .filter((i) => i.children)
              .map((i) => (
                <div key={i.label}>
                  <h2>{i.label}</h2>
                  {list(i.children as MenuLink[])}
                </div>
              ))}
          </nav>
        </div>
        <div className="footer-notice">
          <Logo />
          <p>
            {f.notice[lang]}{' '}
            <A href={OFFICIAL_URL} lang={lang}>
              {OFFICIAL_URL}
            </A>
          </p>
        </div>
      </div>
    </footer>
  )
}
