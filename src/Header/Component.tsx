import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getContact, getNav, getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, c, pages] = await Promise.all([getNav(lang), getContact(lang), getPages()])
  const en = lang === 'en'
  const pairs = Object.fromEntries(pages.filter((p) => p.lang === lang).map((p) => [pathOf(p.slug), p.other]))
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={en ? '/en' : '/'}>
          <Logo alt={en ? 'International Plating, home page' : 'International Plating, pagina de început'} />
        </Link>
        {/* Narrow screens only: wide ones show the number in the bar. */}
        <a aria-label={`${en ? 'Call' : 'Sunați la'} ${c.phone.label}`} className="call" href={c.phone.href}>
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
            <>
              <LangSwitch fallback={en ? '/' : '/en'} label={en ? 'Română' : 'English'} lang={en ? 'ro' : 'en'} pairs={pairs} />
              <a className="menu-phone" href={c.phone.href}>
                {c.phone.label}
              </a>
            </>
          }
          items={items}
          strings={en ? { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' } : undefined}
        />
      </div>
    </header>
  )
}
