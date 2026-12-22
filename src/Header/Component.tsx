import Link from 'next/link'
import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { nb } from '@/components/site/ui'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items, cta } = await getHeader()
  const { reception } = (await getFooter()).contact
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="Casa Românească, pagina principală" width={366} height={355} />
        </Link>
        <a className="site-header__call" href={reception.href}>
          <span className="sr-only">Sunați la recepție: </span>
          {nb(reception.number)}
        </a>
        <SiteMenu
          items={items}
          cta={cta}
          extra={
            <a href={reception.href}>
              <span className="sr-only">Sunați la recepție: </span>
              {nb(reception.number)}
            </a>
          }
        />
      </div>
    </header>
  )
}
