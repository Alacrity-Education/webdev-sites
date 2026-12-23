import Link from 'next/link'
import React from 'react'
import { getPages, getSite } from '@/data/site'
import type { Lang } from '@/types'
import { LanguageLink } from './LanguageLink'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

const STRINGS = {
  ro: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  en: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
}

export async function Header({ lang }: { lang: Lang }) {
  const [{ menu, cta }, pages] = await Promise.all([getSite(lang), getPages(lang)])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Aqua Montaj" height="90" src="/aqua-montaj-alb.svg" width="846" />
          <span className="sr">{lang === 'ro' ? ', pagina de început' : ', home page'}</span>
        </Link>
        <SiteMenu cta={cta} extra={<LanguageLink lang={lang} pages={pages.map((p) => [p.slug, p.other])} />} items={menu} strings={STRINGS[lang]} />
      </div>
    </header>
  )
}
