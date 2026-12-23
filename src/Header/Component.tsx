import React from 'react'

import { getNav, getPairs } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, pairs] = await Promise.all([getNav(lang), getPairs()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'ro' ? '/' : '/de'}>
          <img alt={t.home} height="72" src="/nl-leasing.svg" width="72" />
        </a>
        <SiteMenu cta={{ ...cta, href: tel(cta.href) }} items={items} strings={t.menu} />
        <LangSwitch pairs={pairs} {...t.other} />
      </div>
    </header>
  )
}
