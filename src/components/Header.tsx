import Link from 'next/link'
import React from 'react'

import { getCompany, getHeader } from '@/data/site'
import { shown, T, tel, tight } from '@/site/strings'
import type { Lang } from '@/types'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'

export async function Header({ lang = 'ro' }: { lang?: Lang }) {
  const [{ items, cta, other }, { phone }] = await Promise.all([getHeader(lang), getCompany()])
  const t = T[lang]
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={lang === 'es' ? '/es' : '/'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={t.start} height={101} src="/logo.svg" width={522} />
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">{t.call}</span>
            {tight(shown(phone, lang))}
          </span>
        </a>
        <SiteMenu
          cta={cta}
          extra={
            <a href={other.href} hrefLang={lang === 'es' ? 'ro' : 'es'} lang={lang === 'es' ? 'ro' : 'es'}>
              {other.label}
            </a>
          }
          items={items}
          {...(lang === 'es' && { strings: { nav: 'Menú principal', open: 'Menú', close: 'Cerrar', external: 'en otro sitio' } })}
        />
      </div>
    </header>
  )
}
