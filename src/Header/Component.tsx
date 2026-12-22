import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const [{ items, cta }, company] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  const phone = company.mobiles[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${company.name}, pagina de start`} className="brand" href="/">
          {/* The company's own logo; on phones, where its script would be too small, the mark and the name in type. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={company.name} className="brand-logo" height={82} src={`${OFFICIAL_URL}skin/images/logo.png`} width={581} />
          <span aria-hidden="true" className="brand-small">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={40} src="/mark.svg" width={40} />
            <span>
              Invento
              <br />
              Art Design
            </span>
          </span>
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.600 10.800a15.200 15.200 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați </span>
            {phone}
          </span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
