import React from 'react'
import { A } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import { type Lang, T } from '@/i18n'
import { tel } from '@/utilities/phone'

/** Contact details, then the same groups as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [notice, { items }, firm] = await Promise.all([getGlobal<Record<Lang, string>>('footer'), getNav(lang), getFirm()])
  const t = T[lang]
  const groups = [
    ...items.filter((i) => i.children).map((i) => ({ label: i.label, links: i.children as MenuLink[] })),
    { label: t.more, links: [...(items.filter((i) => i.href) as MenuLink[]), { label: t.legal, href: firm.legalPage[lang] }] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">{firm.legal}</p>
            <address>{firm.address[lang]}</address>
            <p>
              {t.phone}:{' '}
              <a className="nowrap" href={tel(firm.phone)}>
                {firm.phone}
              </a>
              <br />
              {t.email}: <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {notice[lang]} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
