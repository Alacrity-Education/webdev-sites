import React from 'react'

import { PhoneIcon } from '@/components/Icons'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { T } from '@/i18n'
import type { Lang } from '@/types'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header({ lang }: { lang: Lang }) {
  const { items, cta } = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo />
          <span className="sr">, {t.home}</span>
        </a>
        <SiteMenu cta={cta} items={items} strings={t.menu} />
        {/* Narrow screens only. */}
        <a aria-label={t.call} className="call" href="tel:+40318056943">
          <PhoneIcon />
        </a>
        <a className="lang" href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang}>
          {t.other.short}
          <span className="sr">: {t.other.name}</span>
        </a>
      </div>
    </header>
  )
}
