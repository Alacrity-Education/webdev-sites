import React from 'react'
import { A } from '@/components/Link'
import { getCompany, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { UI } from '@/i18n'
import type { Lang, Text } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

export async function Footer({ lang }: { lang: Lang }) {
  const [nav, f, c] = await Promise.all([
    getGlobal<Nav>('header'),
    getGlobal<{ notice: Text }>('footer'),
    getCompany(),
  ])
  const t = UI[lang]
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={362} loading="lazy" src="/images/logo-hidrotim-alb.svg" width={1564} />
        <address>
          {c.address[lang].map((l) => (
            <span key={l}>{l}</span>
          ))}
          <span>
            {t.phone} <a href={`tel:${c.phoneHref}`}>{c.phone[lang]}</a>
          </span>
          <span>
            {t.fax} {c.fax[lang]}
          </span>
          <span>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </span>
        </address>
        <nav aria-label={t.pages}>
          <ul>
            {nav[lang].map((l) => (
              <li key={l.href}>
                <A href={l.href} lang={lang}>
                  {l.label}
                </A>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="wrap footer-notice">
        {f.notice[lang]}{' '}
        <A href={OFFICIAL_URL} lang={lang}>
          hidrotim.ro
        </A>
      </p>
    </footer>
  )
}
