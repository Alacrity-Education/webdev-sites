import React from 'react'
import { A, Phones } from '@/components/ui'
import { getFooter, getMenu, getSite } from '@/data/site'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

const flat = (item: MenuItem): MenuLink[] =>
  item.children ? item.children.flatMap((c) => ('children' in c ? c.children : [c])) : [item as MenuLink]

/** Contact details, the menu again (one column per group, if the menu has groups) and the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const [site, menu, footer, t] = [await getSite(lang), await getMenu(lang), await getFooter(lang), UI[lang]]
  const groups = menu.items.filter((i) => i.children)
  const single = [...menu.items.filter((i) => !i.children), menu.cta, ...footer.more]
  const columns = [...(single.length ? [{ label: t.footerMenu, links: single.flatMap(flat) }] : []), ...groups.map((g) => ({ label: g.label, links: flat(g) }))]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={site.name} height={site.logo.height} src={site.logo.light} width={site.logo.width} />
          </div>
          <div>
            <address>
              {site.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <Phones phones={site.phones} />
            <p>
              <a className="mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          {[...columns, ...(footer.legal.length ? [{ label: t.documents, links: footer.legal }] : [])].map((c) => (
            <nav aria-label={c.label} key={c.label}>
              <h2>{c.label}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-note">
          {footer.notice}{' '}
          <A href={site.official} lang={lang}>
            {site.officialLabel}
          </A>
        </p>
      </div>
    </footer>
  )
}
