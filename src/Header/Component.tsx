import Link from 'next/link'
import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { nb } from '@/components/site/ui'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items, cta } = await getHeader()
  const phone = (await getFooter()).contact.phones[0]!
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
        <a className="site-header__call" href={phone.href} aria-label={`Sunați: ${phone.number}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          <span>{nb(phone.number)}</span>
        </a>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
