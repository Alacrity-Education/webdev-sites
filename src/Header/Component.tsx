import Link from 'next/link'
import React from 'react'

import { getContact, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, c] = await Promise.all([getGlobal<Nav>('header'), getContact()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label="Metropolitan Construct, pagina de început" className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height="62" src="/logo.svg" width="285" />
        </Link>
        {/* Below the bar's width only: there the number would not fit beside the menu. */}
        <a aria-label={`Sunați la ${c.phone.label}`} className="call" href={c.phone.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu cta={{ label: 'Cerere ofertă', href: '/cerere-oferta' }} items={items} />
      </div>
    </header>
  )
}
