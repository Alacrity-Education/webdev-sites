import Link from 'next/link'
import React from 'react'

import { SiteMenu } from '@/components/SiteMenu/SiteMenu'
import { nb } from '@/components/ui'
import { getHotel, getMenu, type Lang } from '@/site/content'
import { strings } from '@/site/strings'

export async function Header({ lang, twin }: { lang: Lang; twin: string }) {
  const { items } = await getMenu(lang)
  const { phone } = await getHotel()
  const s = strings[lang]
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        {s.skip}
      </a>
      <div className="wrap site-header__bar">
        <Link href={lang === 'ro' ? '/' : '/en'} className="wordmark" aria-label={`Salis Spa Hotel, ${s.home}`}>
          <span className="wordmark__name">Salis</span> <span className="wordmark__kind">Spa Hotel</span>
        </Link>
        <SiteMenu
          items={items}
          strings={s.menu}
          cta={{ label: nb(`${s.book}: ${phone.number}`), href: phone.href }}
          extra={
            // A plain link: the other language has its own root layout.
            <a href={twin} hrefLang={s.other.lang} lang={s.other.lang} aria-label={s.other.label} className="lang">
              {s.other.short}
            </a>
          }
        />
      </div>
    </header>
  )
}
