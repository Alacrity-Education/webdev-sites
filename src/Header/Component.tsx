import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

/** As in the studio's own header: the name stands on a thin line, the tagline hangs under it. */
export async function Header() {
  const [{ items, cta }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="header-line">
        <div className="wrap header-row">
          <Link aria-label={`${c.name}, prima pagină`} className="brand" href="/">
            Edge Studio
          </Link>
          <SiteMenu cta={cta} items={items} />
        </div>
      </div>
      <div className="wrap header-under">
        <p className="tagline">{c.tagline}</p>
        <a className="header-mail" href={`mailto:${c.email}`}>
          {c.email}
        </a>
      </div>
    </header>
  )
}
