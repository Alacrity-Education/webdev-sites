import React from 'react'

import { getNav, getTranslations } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, translations] = await Promise.all([getNav(lang), getTranslations()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={t.home} className="brand" href={lang === 'ro' ? '/' : `/${lang}`}>
          <img alt="" height="456" src="/logo.svg" width="810" />
        </a>
        <SiteMenu cta={cta} items={items} strings={t.menu} />
        <LangSwitch label={t.language} lang={lang} translations={translations} />
      </div>
    </header>
  )
}
