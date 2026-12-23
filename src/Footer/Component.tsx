import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/ui'
import { getContact, getNav } from '@/data/site'
import { LanguageSwitch } from '@/Header/LanguageSwitch'
import type { MenuLink } from '@/Header/SiteMenu'
import { type Lang, UI } from '@/i18n'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ links: MenuLink[]; lang: Lang }> = ({ links, lang }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href} lang={lang}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Address and phones, the groups of the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [c, nav] = await Promise.all([getContact(), getNav()])
  const { items } = nav[lang]
  const t = UI[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>
              {joined(c.address)}
              <br />
              {c.county[lang]}
            </p>
            <p>
              {c.phones.map((p) => (
                <React.Fragment key={p.href}>
                  <a href={p.href}>{lang === 'ro' ? p.label : p.intl}</a>
                  <br />
                </React.Fragment>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links lang={lang} links={g.children as MenuLink[]} />
              </nav>
            ))}
          <nav aria-label="Motoland">
            <h2>Motoland</h2>
            <Links lang={lang} links={[...(items.filter((i) => i.href) as MenuLink[]), { label: 'Facebook', href: c.facebook }]} />
          </nav>
          <div>
            <h2>{t.languages}</h2>
            <LanguageSwitch lang={lang} />
          </div>
        </div>
        <p className="footer-notice">
          {joined(t.notice)} <A href={OFFICIAL_URL} lang={lang}>moto-land.ro</A>
        </p>
      </div>
    </footer>
  )
}
