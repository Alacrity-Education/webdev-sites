import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Lang } from '@/types'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

const TEXT = {
  ro: { home: 'Eco Horticultura, pagina de început', call: 'Sunați la', other: 'English', strings: undefined },
  en: {
    home: 'Eco Horticultura, home page',
    call: 'Call',
    other: 'Română',
    strings: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'external site' },
  },
}

export async function Header({ lang }: { lang: Lang }) {
  const { items, cta } = await getGlobal<Nav>(lang === 'en' ? 'header-en' : 'header')
  const t = TEXT[lang]
  const other = lang === 'en' ? 'ro' : 'en'
  const phone = cta.label.replace(/^\D+/, '')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'en' ? '/en' : '/'}>
          <Logo alt={t.home} />
        </a>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={`${t.call} ${phone}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={cta}
          extra={
            <a className="lang" href={other === 'en' ? '/en' : '/'} hrefLang={other} lang={other}>
              {t.other}
            </a>
          }
          items={items}
          strings={t.strings}
        />
      </div>
    </header>
  )
}
