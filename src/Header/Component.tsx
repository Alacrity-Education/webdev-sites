import Link from 'next/link'
import React from 'react'
import { getCompany, getGlobal, getPages } from '@/data/site'
import { Logo } from '@/drawings/Logo'
import { t } from '@/strings'
import type { Lang } from '@/types'
import { pathOf, tel } from '@/utilities/siteMetadata'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, { items: MenuItem[]; cta: MenuLink }>

export async function Header({ lang }: { lang: Lang }) {
  const [nav, c, pages] = await Promise.all([getGlobal<Nav>('header'), getCompany(), getPages(lang)])
  const s = t(lang)
  const { items, cta } = nav[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={s.home} className="brand" href={lang === 'hu' ? '/hu' : '/'}>
          <Logo />
          TIBSIL
        </Link>
        <a className="header-phone" href={tel(c.phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">{s.call} </span>
            {c.phone}
          </span>
        </a>
        <SiteMenu
          cta={cta}
          extra={<LangSwitch fallback={lang === 'hu' ? '/' : '/hu'} label={s.otherLang} lang={lang === 'hu' ? 'ro' : 'hu'} pairs={Object.fromEntries(pages.map((p) => [pathOf(p), p.other]))} />}
          items={items}
          strings={s.menu}
        />
      </div>
    </header>
  )
}
