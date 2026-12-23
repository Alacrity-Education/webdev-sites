import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getLocal, getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

const ENGLISH = { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' }

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, pages] = await Promise.all([getLocal<Nav>('header', lang), getPages()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'en' ? '/en' : '/'}>
          <Logo alt={lang === 'ro' ? 'Optimatic Solutions, prima pagină' : 'Optimatic Solutions, home page'} />
        </Link>
        <SiteMenu cta={cta} items={items} {...(lang === 'en' && { strings: ENGLISH })} />
        <LangSwitch lang={lang} pairs={Object.fromEntries(pages.map((p) => [pathOf(p.slug), pathOf(p.pair)]))} />
      </div>
    </header>
  )
}
