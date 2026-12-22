import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal, getProducts, getTwins, PRODUCTS, productHref } from '@/data/site'
import { t } from '@/i18n'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

type Nav = { items: (MenuItem & { products?: boolean })[]; cta: MenuLink }

/** The menu of content/globals/header.json; the group marked `products` lists the product pages. */
export const getNav = async (lang: Lang): Promise<{ items: MenuItem[]; cta: MenuLink }> => {
  const [nav, products] = await Promise.all([getGlobal<Record<Lang, Nav>>('header'), getProducts()])
  const { items, cta } = nav[lang]
  const list = [
    { label: t(lang).allProducts, href: PRODUCTS[lang] },
    ...products.map((p) => ({ label: p.short[lang], href: productHref(p, lang) })),
  ]
  return { cta, items: items.map(({ products: here, ...i }) => (here ? { label: i.label, children: list } : i)) }
}

export async function Header({ lang }: { lang: Lang }) {
  const [{ items, cta }, twins] = await Promise.all([getNav(lang), getTwins()])
  const s = t(lang)
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'en' ? '/en' : '/'}>
          <Logo alt={s.home} />
        </Link>
        {/* Narrow screens only: the bar has this button in the menu itself. */}
        <a aria-label={`${s.call} ${cta.label}`} className="call" href={cta.href}>
          <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
            <path
              d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
              fill="currentColor"
            />
          </svg>
        </a>
        <SiteMenu
          cta={{ ...cta, label: `${s.call} ${cta.label}` }}
          extra={<LangSwitch label={s.language} lang={lang} twins={twins} />}
          items={items}
          strings={s.menu}
        />
      </div>
    </header>
  )
}
