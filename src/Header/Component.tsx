import React from 'react'

import { getFirm, getNav, getTranslations } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, translations, firm] = await Promise.all([getNav(lang), getTranslations(), getFirm()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={t.home} className="brand" href={lang === 'ro' ? '/' : `/${lang}`}>
          <img alt="" height="48" src="/favicon.svg" width="40" />
          <span>
            <strong>{firm.name}</strong>
            <small lang="en">{firm.tagline}</small>
          </span>
        </a>
        <SiteMenu cta={cta} items={items} strings={t.menu} />
        <LangSwitch label={t.language} lang={lang} translations={translations} />
      </div>
    </header>
  )
}
