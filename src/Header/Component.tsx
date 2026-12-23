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
          <Logo alt="Impal, prima pagină" wide />
        </Link>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={cta.label.replace(/^Sunați:/, 'Sunați la')} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.250 11.400 11.400 0 0 0 3.600.570 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.200 2.450.570 3.570a1 1 0 0 1-.250 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
