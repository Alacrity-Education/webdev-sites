import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal, getTwins } from '@/data/site'
import type { Contact, Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, MenuItem[]>

const T = {
  ro: { home: 'Electro Exim, pagina de început', call: 'Sunați la', menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' } },
  en: { home: 'Electro Exim, home page', call: 'Call', menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'another site' } },
}

export async function Header({ lang }: { lang: Lang }) {
  const [nav, c, twins] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Contact>('contact'), getTwins()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'en' ? '/en' : '/'}>
          <Logo alt={t.home} />
        </a>
        {/* Narrow screens only: the wide bar has the number in the menu itself. */}
        <a aria-label={`${t.call} ${c.phone.label}`} className="call" href={c.phone.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={c.phone} extra={<LangSwitch lang={lang} twins={twins} />} items={nav[lang]} strings={t.menu} />
      </div>
    </header>
  )
}
