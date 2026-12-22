import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal, getPages } from '@/data/site'
import type { Lang } from '@/types'
import { pathOf } from '@/utilities/siteMetadata'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

const STRINGS = {
  ro: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site', home: 'CONSTRUCT-BM, pagina de început', call: 'Sunați la' },
  en: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site', home: 'CONSTRUCT-BM, home page', call: 'Call' },
}

/** The company's red band with its toothed lower edge, the logo and the menu. */
export async function Header({ lang }: { lang: Lang }) {
  const [nav, pages] = await Promise.all([getGlobal<Record<Lang, Nav>>('header'), getPages()])
  const { items, cta } = nav[lang]
  const s = STRINGS[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo alt={s.home} />
        </Link>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={`${s.call} ${cta.label}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={{ ...cta, label: `${s.call} ${cta.label}` }}
          extra={<LangSwitch lang={lang} pairs={Object.fromEntries(pages.map((p) => [pathOf(p.slug), pathOf(p.other)]))} />}
          items={items}
          strings={s}
        />
      </div>
    </header>
  )
}
