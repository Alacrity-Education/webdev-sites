import React from 'react'
import { Logo } from '@/components/Logo'
import { getCompany, getGlobal } from '@/data/site'
import type { Lang } from '@/types'
import { T } from '@/utilities/labels'
import { path } from '@/utilities/siteMetadata'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, MenuItem[]>

export async function Header({ lang, pair }: { lang: Lang; pair: string }) {
  const [nav, c] = await Promise.all([getGlobal<Nav>('header'), getCompany(lang)])
  const t = T[lang]
  const other = lang === 'ro' ? 'hu' : 'ro'
  return (
    <>
      <div className="topline">
        <div className="wrap">
          <p>
            <a href={`tel:${c.tel}`}>{c.phone}</a>
            <a className="top-mail" href={`mailto:${c.email}`}>
              {c.email}
            </a>
            <span className="top-place">
              {c.street}, {c.town}
            </span>
          </p>
          <a className="lang" href={path(pair)} hrefLang={other} lang={other}>
            {t.other}
          </a>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={lang === 'ro' ? '/' : '/hu'}>
            <Logo alt={t.home} />
          </a>
          <SiteMenu items={nav[lang]} strings={t.menu} />
        </div>
      </header>
    </>
  )
}
