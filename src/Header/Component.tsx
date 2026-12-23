import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal, getTwins } from '@/data/site'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, { items: MenuItem[]; cta: MenuLink }>

const STRINGS = {
  ro: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  en: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'other website' },
}

export async function Header({ lang }: { lang: Lang }) {
  const [nav, twins] = await Promise.all([getGlobal<Nav>('header'), getTwins()])
  const { items, cta } = nav[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo />
          <span className="sr">{lang === 'ro' ? ', pagina de început' : ', home page'}</span>
        </a>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={cta.label} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={cta} extra={<LangSwitch lang={lang} twins={twins} />} items={items} strings={STRINGS[lang]} />
      </div>
    </header>
  )
}
