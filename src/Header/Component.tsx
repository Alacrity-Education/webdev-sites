import React from 'react'

import { CATALOG, categoryPath, productsPath } from '@/catalog'
import { Logo } from '@/components/Logo'
import { getContact, getNav, getPairs } from '@/data/site'
import { type Lang, T } from '@/i18n'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** The menu of content/globals/header.json; its first group is the list of categories, in the company's order. */
export const menuItems = async (lang: Lang): Promise<MenuItem[]> => {
  const { items } = await getNav(lang)
  return [
    {
      label: T[lang].products,
      children: [
        { label: T[lang].all, href: productsPath(lang) },
        ...CATALOG[lang].flatMap((c) => [
          { label: c.name, href: categoryPath(lang, c) },
          ...(c.key === '64' ? [{ label: T[lang].table14, href: `${categoryPath(lang, c)}#tabel` }] : []),
        ]),
      ],
    },
    ...items,
  ]
}

export async function Header({ lang }: { lang: Lang }) {
  const [items, pairs, c] = await Promise.all([menuItems(lang), getPairs(), getContact()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a aria-label={t.home} className="brand" href={lang === 'ro' ? '/' : '/de'}>
          <Logo />
        </a>
        <SiteMenu cta={{ label: c.phone, href: c.phoneHref }} items={items} strings={t.menu} />
        <LangSwitch pairs={pairs} {...t.other} />
      </div>
    </header>
  )
}
