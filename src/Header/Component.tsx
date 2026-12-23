import Link from 'next/link'
import React from 'react'
import { getCompany, getGlobal, getPages, getProjects, href, projectHref } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, MenuItem[]>

export async function Header({ lang }: { lang: Lang }) {
  const [nav, c, pages, projects] = await Promise.all([
    getGlobal<Nav>('header'),
    getCompany(),
    getPages(lang),
    getProjects(),
  ])
  const t = UI[lang]
  const other = lang === 'ro' ? 'en' : 'ro'
  const pairs = Object.fromEntries([
    ...pages.map((p) => [href(p), p.other]),
    ...projects.flatMap((p) => (p.slug ? [[projectHref(p, lang), projectHref(p, other)]] : [])),
  ])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={t.home} height={484} src="/logo.svg" width={1206} />
        </Link>
        <SiteMenu
          cta={{ label: c.phone, href: `tel:${c.phoneHref}` }}
          extra={
            <LangSwitch
              fallback={lang === 'ro' ? '/en' : '/'}
              hrefLang={other}
              label={t.other}
              pairs={pairs}
              short={t.otherShort}
            />
          }
          items={nav[lang]}
          strings={t.menu}
        />
      </div>
    </header>
  )
}
