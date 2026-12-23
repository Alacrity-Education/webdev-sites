import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal, getPages, pathOf } from '@/data/site'
import type { Contact, Lang } from '@/types'
import { STRINGS } from '@/utilities/strings'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, { items: MenuItem[]; cta: MenuLink; more: MenuLink[] }>

export async function Header({ lang }: { lang: Lang }) {
  const [nav, c, pages] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Contact>('contact'), getPages()])
  const s = STRINGS[lang]
  const other = Object.fromEntries(pages.filter((p) => p.lang === lang).map((p) => [pathOf(p.slug), p.other]))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={s.home} className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo />
        </Link>
        {/* Narrow screens only: on wide ones the button in the bar leads to the phone number. */}
        <a aria-label={`${s.call} ${c.phone[lang]}`} className="call" href={c.phone.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={nav[lang].cta} extra={<LangSwitch lang={lang} pages={other} />} items={nav[lang].items} strings={s.menu} />
      </div>
    </header>
  )
}
