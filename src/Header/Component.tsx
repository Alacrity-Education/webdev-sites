import Link from 'next/link'
import React from 'react'

import { getGlobal, type HeaderData } from '@/components/site/content'
import { Logo } from '@/components/site/Logo'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'

export async function Header() {
  const { items, cta } = await getGlobal<HeaderData>('header')
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" aria-label="GAL Câmpia Brăilei, pagina principală">
          <Logo />
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
