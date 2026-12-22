import Link from 'next/link'
import React from 'react'
import { Nav } from './Nav.client'
import { getNav } from './tree'

export const Header: React.FC<{ lang?: 'ro' | 'en' }> = async ({ lang = 'ro' }) => {
  const en = lang === 'en'
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href={en ? '/en' : '/'} className="logo" aria-label={en ? 'Kogayon, home' : 'Kogayon, pagina de început'}>
          <img src="/logo-kogayon.png" width={203} height={120} alt="" />
        </Link>
        <Nav items={await getNav(lang)} lang={lang} />
      </div>
    </header>
  )
}
