import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { EMAIL } from '@/utilities/offer'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="Railing Design, pagina de început" />
        </Link>
        {/* Narrow screens only: the company publishes an e-mail address and no phone number. */}
        <a aria-label={`Scrieți la ${EMAIL}`} className="call" href={`mailto:${EMAIL}`}>
          <svg aria-hidden="true" fill="none" height="22" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="22">
            <path d="M3 6h18v13H3zM3 7l9 7 9-7" />
          </svg>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
