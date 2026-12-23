import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const [{ items, cta }, c] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="Smarbox Prod, pagina de început" />
        </Link>
        {/* The number is spelled out where there is room, and is only an icon on phones. */}
        <a aria-label={`Sunați la ${c.mobile.label}`} className="call" href={c.mobile.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
          <span>{c.mobile.label}</span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
