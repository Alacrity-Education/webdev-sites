import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** `cta` is the first phone number: the button at the end of the bar, and an icon beside the menu button on phones. */
export type Nav = { items: MenuItem[]; cta: MenuLink }

const STRINGS = { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik weboldalon' }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo />
          <span className="sr">, kezdőlap</span>
        </Link>
        <a aria-label={`Hívás: ${cta.label}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={cta} items={items} strings={STRINGS} />
      </div>
    </header>
  )
}
