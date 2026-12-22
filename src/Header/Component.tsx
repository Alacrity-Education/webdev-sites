import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="FONSS, pagina de început" />
        </Link>
        <SiteMenu
          cta={cta}
          extra={
            <a className="lang" href="/en" hrefLang="en" lang="en">
              English
            </a>
          }
          items={items}
        />
      </div>
    </header>
  )
}
