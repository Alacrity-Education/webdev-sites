import React from 'react'

import { getFirm, getNav, getPairs } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [items, pairs, { phone }] = await Promise.all([getNav(lang), getPairs(), getFirm()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <img alt={t.home} height="35" src="/laborex.svg" width="236" />
        </a>
        <SiteMenu cta={{ label: phone, href: tel(phone) }} items={items} strings={t.menu} />
        <LangSwitch pairs={pairs} {...t.other} />
      </div>
    </header>
  )
}
