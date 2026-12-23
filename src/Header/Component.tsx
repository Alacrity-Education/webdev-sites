import Link from 'next/link'
import React from 'react'
import { Mark } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink; phone: MenuLink }

export async function Header({ lang }: { lang: Lang }) {
  const { items, cta, phone } = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  const en = lang === 'en'
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={en ? '/en' : '/'}>
          <Mark />
          <span>
            General <span>Industry</span>
          </span>
          <span className="sr">{en ? ', home page' : ', prima pagină'}</span>
        </Link>
        {/* Narrow screens only. */}
        <a aria-label={`${en ? 'Call' : 'Sunați la'} ${phone.label}`} className="call" href={phone.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={cta}
          extra={<LangSwitch lang={lang} />}
          items={items}
          {...(en ? { strings: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' } } : {})}
        />
      </div>
    </header>
  )
}
