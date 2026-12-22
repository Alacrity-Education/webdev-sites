import Link from 'next/link'
import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { nb } from '@/components/site/ui'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items } = await getHeader()
  const { mobile } = (await getFooter()).contact
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Cabana Repaș, pagina principală" width={3055} height={668} />
        </Link>
        <SiteMenu items={items} cta={{ label: nb(`Sunați: ${mobile.number}`), href: mobile.href }} />
      </div>
    </header>
  )
}
