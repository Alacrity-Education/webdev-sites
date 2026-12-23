import Link from 'next/link'
import React from 'react'
import { getGlobal, getPages } from '@/data/site'
import type { Locale } from '@/types'
import { pathOf } from '@/utilities/siteMetadata'
import { LanguageLink } from './LanguageLink'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink; callLabel: string }

export async function Header({ locale }: { locale: Locale }) {
  const [{ items, cta, callLabel }, pages] = await Promise.all([getGlobal<Nav>(`header-${locale}`), getPages(locale)])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={locale === 'ro' ? 'Readymix Agregate, pagina de început' : 'Readymix Agregate, főoldal'} className="brand" href={locale === 'ro' ? '/' : '/hu'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={148} src="/logo.svg" width={295} />
          <span>Agregate</span>
        </Link>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={callLabel} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={cta}
          extra={<LanguageLink locale={locale} pairs={Object.fromEntries(pages.map((p) => [pathOf(p.slug), p.other]))} />}
          items={items}
          strings={
            locale === 'ro'
              ? { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' }
              : { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik oldalon' }
          }
        />
      </div>
    </header>
  )
}
