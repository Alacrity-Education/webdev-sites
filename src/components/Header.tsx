import React from 'react'
import { getSite, getTexts } from '@/data/site'
import { href, type Lang } from '@/lib/i18n'
import type { NavKey } from '@/types'
import { tel } from '@/utilities/phone'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export const NAV: NavKey[] = ['nou', 'pizza', 'paste', 'salate', 'desert', 'bauturi', 'contact']

export async function Header({ lang }: { lang: Lang }) {
  const [t, site] = await Promise.all([getTexts(lang), getSite(lang)])
  return (
    <>
      {/* The striped awning of the official site. */}
      <div aria-hidden="true" className="awning" />
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={href('home', lang)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={t.ui.home} height={247} src="/logo.svg" width={407} />
          </a>
          <LangSwitch label={t.ui.language} lang={lang} />
          <SiteMenu
            cta={{ label: `${t.ui.call}: ${site.phone}`, href: tel(site.phone) }}
            items={NAV.map((k) => ({ label: t.nav[k], href: href(k, lang) }))}
            strings={{ nav: t.ui.mainMenu, open: t.ui.open, close: t.ui.close, external: t.ui.external }}
          />
        </div>
      </header>
    </>
  )
}
