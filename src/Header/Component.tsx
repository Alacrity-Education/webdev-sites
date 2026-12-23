import Link from 'next/link'
import React from 'react'

import { PhoneIcon } from '@/components/Icons'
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
          <Logo />
          <span className="sr">, pagina de început</span>
        </Link>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={cta.label.replace(/^Sunați:/, 'Sunați la')} className="call" href={cta.href}>
          <PhoneIcon />
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
