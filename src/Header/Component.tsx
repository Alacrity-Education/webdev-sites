import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getHeader } from '@/components/site/content'
import { nb } from '@/components/site/ui'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items } = await getHeader()
  const { riding } = (await getFooter()).contact
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="Centrul de Echitație Poiana Brașov, pagina principală">
          <Logo />
        </Link>
        <SiteMenu items={items} cta={{ label: nb(`Sunați: ${riding.number}`), href: riding.href }} />
      </div>
    </header>
  )
}
