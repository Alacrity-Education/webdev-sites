import Link from 'next/link'
import React from 'react'

import { getGlobal, type HeaderData } from '@/components/ccs/content'
import { Logo } from '@/components/Logo/Logo'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items, cta } = await getGlobal<HeaderData>('header')
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="CCS Iași, pagina principală">
          <Logo />
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
