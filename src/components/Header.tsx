import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader } from '@/data/site'
import { tel, tight } from '@/site/strings'
import { Logo } from './Logo'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header() {
  const [{ items, cta }, { phone }] = await Promise.all([getHeader(), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo />
          <span>
            Prodcomplex <span className="brand-sa">SA</span>
          </span>
          <span className="sr">, pagina de început</span>
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 12l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z" fill="currentColor" />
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
