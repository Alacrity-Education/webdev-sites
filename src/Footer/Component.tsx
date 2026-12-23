import React from 'react'
import { A } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import { type Lang, T } from '@/i18n'
import { tel } from '@/utilities/phone'

/** Contact details, then the pages of the menu and the partners section. */
export async function Footer({ lang }: { lang: Lang }) {
  const [notice, { items }, firm] = await Promise.all([getGlobal<Record<Lang, string>>('footer'), getNav(lang), getFirm()])
  const t = T[lang]
  const links = items as MenuLink[]
  const about = lang === 'ro' ? '/despre-noi' : '/en/about-us'
  const all = links.flatMap((l) => (l.href.endsWith(lang === 'ro' ? '/produse' : '/products') ? [l, { label: t.partners, href: `${about}#${lang === 'ro' ? 'parteneri' : 'partners'}` }] : [l]))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">{firm.legal}</p>
            <address>{firm.address[lang]}</address>
          </div>
          <p>
            {t.phone}:{' '}
            <a className="nowrap" href={tel(firm.phone)}>
              {firm.phone}
            </a>
            <br />
            {t.fax}: <span className="nowrap">{firm.fax}</span>
            <br />
            {t.email}: <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </p>
          <nav aria-label={t.more}>
            <ul>
              {all.map((l) => (
                <li key={l.label}>
                  <A href={l.href} lang={lang}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice[lang]} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
