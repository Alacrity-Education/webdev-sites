import Link from 'next/link'
import React from 'react'
import { getCompany, getGlobal, getPages, href } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'
import { LangSwitch } from './LangSwitch'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = Record<Lang, (MenuItem & { href: string })[]>

export async function Header({ lang }: { lang: Lang }) {
  const [nav, c, pages] = await Promise.all([getGlobal<Nav>('header'), getCompany(), getPages(lang)])
  const t = UI[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'ro' ? '/' : '/en'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={t.home} height={772} src="/images/logo-bon-steel.svg" width={1780} />
        </Link>
        <SiteMenu
          cta={{ label: c.phone[lang], href: `tel:${c.phoneHref}` }}
          extra={
            <LangSwitch
              fallback={lang === 'ro' ? '/en' : '/'}
              hrefLang={lang === 'ro' ? 'en' : 'ro'}
              label={t.other}
              pairs={Object.fromEntries(pages.map((p) => [href(p), p.other]))}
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
