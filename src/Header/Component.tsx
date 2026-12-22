import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal, getPages } from '@/data/site'
import { pathOf, STRINGS } from '@/strings'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header({ lang }: { lang: Lang }) {
  const [nav, pages] = await Promise.all([getGlobal<Record<Lang, Nav>>('header'), getPages()])
  const { items, cta } = nav[lang]
  const pairs = Object.fromEntries(pages.filter((p) => p.lang === lang).map((p) => [pathOf(p.slug), pathOf(p.pair)]))
  const t = STRINGS[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <Logo alt={t.home} />
        </Link>
        <SiteMenu cta={cta} items={items} strings={t.menu} />
        <LangSwitch label={t.other} pairs={pairs} to={lang === 'ro' ? 'en' : 'ro'} />
      </div>
    </header>
  )
}
