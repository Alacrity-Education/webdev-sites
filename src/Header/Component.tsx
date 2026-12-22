import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const [{ items, cta }, company] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="OLHIB, prima pagină" height={98} src="https://www.olhib.ro/ro/files/images/logo.png" width={231} />
        </Link>
        <a className="header-phone" href={tel(company.phone)}>
          <span className="sr">Telefon </span>
          {company.phone}
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
