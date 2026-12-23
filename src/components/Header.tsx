import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader } from '@/data/site'
import { tel, tight } from '@/site/strings'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header() {
  const [{ items, cta }, { phone }] = await Promise.all([getHeader(), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Central Business Plaza, pagina de început" height={110} src="/logo.svg" width={326} />
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M5 3h4l2 5-2.500 1.800a12 12 0 0 0 5.700 5.700L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați </span>
            {tight(phone)}
          </span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
