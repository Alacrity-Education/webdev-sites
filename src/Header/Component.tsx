import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getContact, getGlobal, getPages } from '@/data/site'
import { T } from '@/i18n'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [{ items }, { phones }, pages] = await Promise.all([getGlobal<Nav>(`header-${lang}`), getContact(), getPages(lang)])
  const pairs = Object.fromEntries(pages.map((p) => [p.slug === 'home' ? '/' : `/${p.slug}`, p.alternate]))
  const phone = phones[0]!
  const other = { home: T[t.other.lang].home, label: t.other.label, lang: t.other.lang, pairs }
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={t.home}>
          <Logo alt={t.homeLabel} />
        </Link>
        {/* Narrow screens only: on wide ones the bar itself has the language and the number. */}
        <span className="narrow">
          <LangSwitch {...other} short={t.other.short} />
          <a aria-label={`${t.call} ${phone.label}`} className="call" href={phone.href}>
            <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
              <path
                d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
                fill="currentColor"
              />
            </svg>
          </a>
        </span>
        <SiteMenu cta={{ label: phone.label, href: phone.href }} extra={<LangSwitch {...other} />} items={items} strings={t.menu} />
      </div>
    </header>
  )
}
