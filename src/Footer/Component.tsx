import React from 'react'
import { CATALOG, categoryPath, productsPath } from '@/catalog'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getContact, getNav } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import { type Lang, T } from '@/i18n'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Group: React.FC<{ title: string; links: MenuLink[]; long?: boolean }> = ({ title, links, long }) => (
  <nav aria-label={title} className={long ? 'footer-long' : undefined}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  </nav>
)

/** Address and phone, the groups of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [c, nav] = await Promise.all([getContact(), getNav(lang)])
  const t = T[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              {c.address}
              <br />
              {c.town}
            </p>
            <p>
              {t.phone} <a href={c.phoneHref}>{c.phone}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <Group links={CATALOG[lang].map((k) => ({ label: k.name, href: categoryPath(lang, k) }))} long title={t.categories} />
          <Group links={[{ label: t.all, href: productsPath(lang) }, ...(nav.items as MenuLink[])]} title={t.pages} />
        </div>
        <p className="footer-notice">
          {t.notice}
          <A href={OFFICIAL_URL} note={t.external}>
            meridianmetal.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
