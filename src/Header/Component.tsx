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
  const phone = c.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="Euro Safety Invest, pagina de început" />
        </Link>
        {/* Narrow screens only: on wide ones the number stands in the first screen and on every product page. */}
        <a aria-label={`Sunați la ${phone.label}`} className="call" href={phone.href}>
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
            <Link className="find" href="/produse">
              <svg aria-hidden="true" height="20" viewBox="0 0 20 20" width="20">
                <path d="M8.5 2a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM13.5 13.5L18.5 18.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
              </svg>
              <span>Căutați un produs</span>
            </Link>
          }
          items={items}
        />
      </div>
    </header>
  )
}
