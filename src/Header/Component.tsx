import React from 'react'

import { Logo } from '@/components/Logo'
import { getFirm, getNav } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { tel, written } from '@/utilities/phone'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, { phones }] = await Promise.all([getNav(lang), getFirm()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={t.home} className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo />
        </a>
        <SiteMenu
          cta={cta}
          extra={
            <span className="header-extra">
              <a href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang}>
                {t.other.label}
              </a>
              <a className="header-phone" href={tel(phones[0]!)}>
                {written(phones[0]!, lang)}
              </a>
            </span>
          }
          items={items}
          strings={t.menu}
        />
      </div>
    </header>
  )
}
