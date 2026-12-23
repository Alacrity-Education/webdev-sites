import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { type Lang, ui } from '@/i18n'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, { items: MenuItem[]; cta: MenuLink }>

export async function Header({ lang }: { lang: Lang }) {
  const { items, cta } = (await getGlobal<Nav>('header'))[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        {/* A plain link: on the 404 page there is no router to follow. */}
        <a className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo />
          <span className="sr">, {ui[lang].home}</span>
        </a>
        <SiteMenu cta={cta} items={items} strings={ui[lang].menu} />
        <LangSwitch lang={lang} />
        {/* Narrow screens only: on wide ones the menu's own button shows the number. */}
        <a aria-label={`${ui[lang].call} ${cta.label}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>
    </header>
  )
}
