import Link from 'next/link'
import React from 'react'

import { getGlobal } from '@/data/site'
import { SITE_NAME, tel } from '@/utilities/siteMetadata'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; phone: string }

export async function Header() {
  const { items, phone } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`${SITE_NAME} Sibiu, prima pagină`} height={59} src="https://soradiprod.ro/_images/logo1.jpg" width={320} />
        </Link>
        <SiteMenu items={items} />
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sună la </span>
            <span className="header-phone-place">Atelier </span>
            {phone}
          </span>
        </a>
      </div>
    </header>
  )
}
