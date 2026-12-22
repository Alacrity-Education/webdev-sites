import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { getNav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { t } from '@/i18n'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; pages: string; home: MenuLink; address: string[]; notice: string }

/** The pasture drawn under every page of the original site, then contact, the menu again and the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const [data, { items }] = await Promise.all([getGlobal<Record<Lang, FooterData>>('footer'), getNav(lang)])
  const f = data[lang]
  const groups = items.filter((i) => i.children)
  const single: MenuLink[] = [f.home, ...items.filter((i) => !i.children).map((i) => ({ label: i.label, href: i.href! }))]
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
    <footer>
      <div aria-hidden="true" className="pasture" />
      <div className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <address>
              <Logo white />
              <h2>{f.name}</h2>
              <Paragraphs lang={lang} text={f.address} />
            </address>
            <nav aria-label={t(lang).menu.nav} className="footer-nav">
              {groups.map((g) => (
                <div className={g.children!.length > 8 ? 'long' : undefined} key={g.label}>
                  <h2>{g.label}</h2>
                  {list(g.children as MenuLink[])}
                </div>
              ))}
              <div>
                <h2>{f.pages}</h2>
                {list(single)}
              </div>
            </nav>
          </div>
          <p className="footer-notice">
            {f.notice}{' '}
            <A href={OFFICIAL_URL} lang={lang}>
              {OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}
            </A>
          </p>
        </div>
      </div>
    </footer>
  )
}
