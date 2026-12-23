import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal, getPages, pathOf } from '@/data/site'
import { T } from '@/i18n'
import type { Contact, Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, MenuItem[]>

export async function Header({ lang }: { lang: Lang }) {
  const [nav, c, pages] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Contact>('contact'), getPages()])
  const t = T[lang]
  const other = lang === 'ro' ? 'en' : 'ro'
  const pairs = Object.fromEntries(pages.filter((p) => p.lang === lang).map((p) => [pathOf(p.slug), pathOf(p.other)]))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo alt={t.home} />
        </Link>
        {/* Narrow screens only: wide ones show the number in the bar. */}
        <a aria-label={`${t.call} ${c.phone[lang]}`} className="call" href={c.tel}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={{ label: c.phone[lang], href: c.tel }}
          extra={<LangSwitch fallback={other === 'en' ? '/en' : '/'} label={t.otherLang} lang={other} pairs={pairs} />}
          items={nav[lang]}
          strings={t.menu}
        />
      </div>
    </header>
  )
}
