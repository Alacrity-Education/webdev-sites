import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader } from '@/data/site'
import { tel, tight } from '@/site/strings'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

/** `phone` replaces the general number on a page that has its own. */
export async function Header({ phone }: { phone?: string }) {
  const [{ items, cta }, company] = await Promise.all([getHeader(), getCompany()])
  const number = phone ?? company.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="RAMS Business Park, pagina de început" height={296} src="/logo.svg" width={800} />
        </Link>
        <a className="header-phone" href={tel(number)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați </span>
            {tight(number)}
          </span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
