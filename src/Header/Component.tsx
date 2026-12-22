import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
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
        <Link
          href="/"
          className="site-header__logo"
          aria-label="Casa de Cultură „Mihail Sadoveanu” Pașcani, pagina principală"
        >
          <Logo />
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
