import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getNav, getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

const STRINGS = {
  ro: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  en: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
}

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, pages] = await Promise.all([getNav(lang), getPages()])
  const twins = Object.fromEntries(pages.map((p) => [pathOf(p.slug), pathOf(p.twin)]))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo alt={lang === 'ro' ? 'Imaculat Lukoserv, pagina de început' : 'Imaculat Lukoserv, home page'} />
        </Link>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={cta.label} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={cta} extra={<LangSwitch lang={lang} twins={twins} />} items={items} strings={STRINGS[lang]} />
      </div>
    </header>
  )
}
