import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { getGlobal } from '@/data/site'
import { Nav } from './Nav.client'

type HeaderData = { nav: Action[]; action: Action; language: Action }

export const Header: React.FC<{ lang?: 'ro' | 'en' }> = async ({ lang = 'ro' }) => {
  const { nav, action, language } = await getGlobal<HeaderData>('header')
  const en = lang === 'en'
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href={en ? '/en' : '/'} className="logo-plate" aria-label={en ? 'Kogayon, home' : 'Kogayon, pagina de început'}>
          <img src="/logo-kogayon.png" width={203} height={120} alt="" />
        </Link>
        {en ? (
          <nav aria-label="Language" className="nav-en">
            <a href="/" hrefLang="ro" lang="ro">
              Site-ul în română
            </a>
          </nav>
        ) : (
          <Nav items={nav} action={action} language={language} />
        )}
      </div>
    </header>
  )
}
