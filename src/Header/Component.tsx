import React from 'react'

import { Mark } from '@/components/Logo'
import { getNav, getPairs } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, pairs] = await Promise.all([getNav(lang), getPairs()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={t.home} className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Mark />
          <b>CEPROCIM</b>
        </a>
        <SiteMenu cta={cta} items={items} strings={t.menu} />
        <LangSwitch pairs={pairs} {...t.other} />
      </div>
    </header>
  )
}
