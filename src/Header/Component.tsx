import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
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
        <Link href="/" className="site-header__logo" aria-label="Camera Executorilor Judecătorești Pitești, pagina principală (Acasă)">
          <Logo />
        </Link>
        <SiteMenu items={items} />
      </div>
    </header>
  )
}
