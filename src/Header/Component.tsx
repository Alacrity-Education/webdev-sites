import Link from 'next/link'
import React from 'react'

import { getHeader } from '@/components/site/content'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items, cta } = await getHeader()
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="Transilvania Golf Club, pagina principală">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-alb.svg" alt="" width={3992} height={2260} />
          <span>
            Transilvania <span className="nowrap">Golf Club</span>
          </span>
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
