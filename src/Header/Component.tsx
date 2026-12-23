import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal, getPages, hrefOf } from '@/data/site'
import { STRINGS } from '@/strings'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, pages] = await Promise.all([getGlobal<Nav>('header', lang), getPages()])
  const s = STRINGS[lang]
  const other = lang === 'en' ? 'ro' : 'en'
  const pairs = Object.fromEntries(pages.filter((p) => p.lang === lang).map((p) => [hrefOf(p.slug), hrefOf(p.alt)]))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={s.home}>
          <Logo alt={s.homeLabel} />
        </Link>
        <LangSwitch home={STRINGS[other].home} hrefLang={other} label={s.other} pairs={pairs} short={s.otherShort} />
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={`${s.call} ${cta.label}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={cta} items={items} strings={s.menu} />
      </div>
    </header>
  )
}
