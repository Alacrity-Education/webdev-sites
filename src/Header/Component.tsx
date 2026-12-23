import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { RequestLink } from '@/components/RequestLink'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; top: Action[] }

/** As on the company's own site: "Despre noi" and "Contact" above, the products in the bar. */
export async function Header() {
  const { items, top } = await getGlobal<Nav>('header')
  const links = top.map((l) => (
    <a href={l.href} key={l.href}>
      {l.label}
    </a>
  ))
  return (
    <>
      <div className="topline">
        <div className="wrap">
          <a href="tel:+40724571173">0724 571 173</a>
          <a className="topline-second" href="tel:+40766492103">
            0766 492 103
          </a>
          <span className="topline-links">{links}</span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-row">
          <Link className="brand" href="/">
            <Logo alt="Tunef, pagina de început" />
          </Link>
          <SiteMenu extra={<span className="sheet-links">{links}</span>} items={items} />
          <RequestLink />
        </div>
      </header>
    </>
  )
}
