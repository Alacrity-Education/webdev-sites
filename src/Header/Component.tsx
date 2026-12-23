import React from 'react'
import { getGlobal, getPages } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [nav, pages] = await Promise.all([getGlobal<Record<Lang, Nav>>('header'), getPages()])
  const { items, cta } = nav[lang]
  const pairs = Object.fromEntries(pages.filter((p) => p.lang === lang).map((p) => [p.slug === 'home' ? '/' : `/${p.slug}`, p.pair]))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={t.homeLabel} className="brand" href={t.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height="65" src="/images/davidson.svg" width="96" />
        </a>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={`${t.callLabel} ${cta.label}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={cta} extra={<LangSwitch lang={lang} pairs={pairs} />} items={items} strings={t.menu} />
      </div>
    </header>
  )
}
