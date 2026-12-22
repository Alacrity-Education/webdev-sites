import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getMenu } from '@/components/site/content'
import { SiteMenu } from '@/components/SiteMenu/SiteMenu'
import { SITE_FULL_NAME } from '@/utilities/siteMetadata'

export async function Header() {
  const { items, cta } = await getMenu()
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo" aria-label={`${SITE_FULL_NAME}, pagina principală`}>
          <Logo />
        </Link>
        <SiteMenu items={items} cta={cta} />
      </div>
    </header>
  )
}
