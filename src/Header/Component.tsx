import Link from 'next/link'
import React from 'react'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export const LOGO = 'https://geotopo.ro/wp-content/themes/new/images/logo_geotopo.png'

export async function Header() {
  const [{ items }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  const office = c.offices[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Geo Topo, prima pagină" height={97} src={LOGO} width={371} />
        </Link>
        <SiteMenu cta={{ label: office.phone, href: `tel:${office.phoneHref}` }} items={items} />
      </div>
    </header>
  )
}
