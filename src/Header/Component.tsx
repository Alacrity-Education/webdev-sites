import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

const STRINGS = { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' }

export async function Header() {
  const [{ items }, { mobile }] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="MobiRomantik, home page" height={56} src="/logo.svg" width={285} />
        </Link>
        <SiteMenu items={items} strings={STRINGS} />
        <a className="header-phone" href={tel(mobile)}>
          <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
            <path
              d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z"
              fill="currentColor"
            />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Call </span>
            {mobile}
          </span>
        </a>
      </div>
    </header>
  )
}
