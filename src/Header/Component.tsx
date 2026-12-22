import Link from 'next/link'
import React from 'react'

import { getHeader } from '@/components/site/content'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items } = await getHeader()
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="brand" aria-label="Monteoru Resort & Spa, pagina principală">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={2304} height={2528} />
          <span>
            <strong>Monteoru</strong>
            Resort &amp; Spa
          </span>
        </Link>
        <SiteMenu items={items} cta={{ label: 'Rezervări', href: '/rezervari' }} />
      </div>
    </header>
  )
}
