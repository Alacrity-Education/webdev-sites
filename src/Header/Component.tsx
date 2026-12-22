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
        <Link href="/" className="site-header__logo" aria-label="Grădinița Așchiuță, pagina principală">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="" width={160} height={160} />
          <span>
            <span>Grădinița</span>
            <span>Așchiuță</span>
          </span>
        </Link>
        <SiteMenu items={items} cta={{ label: nb(`Sunați: ${mobile.number}`), href: mobile.href }} />
      </div>
    </header>
  )
}
