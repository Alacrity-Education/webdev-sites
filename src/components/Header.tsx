import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader } from '@/data/site'
import { SITE_NAME, tel, tight } from '@/site/strings'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header() {
  const [{ items, cta }, company] = await Promise.all([getHeader(), getCompany()])
  const number = company.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {SITE_NAME}
          <span className="sr">, pagina de început</span>
        </Link>
        <a className="header-phone" href={tel(number)}>
          <span className="sr">Sunați la </span>
          {tight(number)}
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
