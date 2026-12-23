import React from 'react'

import { address, getFirm, getPage, getPages } from '@/data/site'
import { LANGS, type Lang, type Strings } from '@/types'
import { shown, tel } from '@/utilities/phone'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

const NAMES: Record<Lang, string> = { ro: 'Română', it: 'Italiano', fr: 'Français', en: 'English' }

export async function Header({ lang, path, t }: { lang: Lang; path?: string[]; t: Strings }) {
  const [{ name, phones, email }, page, pages] = await Promise.all([getFirm(), getPage(path), getPages()])
  /** The same page in another language. */
  const to = (l: Lang) => address(pages.find((p) => p.lang === l && p.key === (page?.key ?? 'home'))!)
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <a href={tel(phones[0]!)}>{shown(phones[0]!, t.dial)}</a>
          <a className="topbar-mail" href={`mailto:${email}`}>
            {email}
          </a>
          <nav aria-label={t.languages}>
            <ul>
              {LANGS.map((l) => (
                <li key={l}>
                  <a aria-current={l === lang ? 'true' : undefined} href={to(l)} hrefLang={l} lang={l}>
                    <span aria-hidden="true">{l.toUpperCase()}</span>
                    <span className="sr">{NAMES[l]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={address({ lang, slug: '' })}>
            <img alt={`${name}, ${t.home}`} height="200" src="/logo.svg" width="979" />
          </a>
          <SiteMenu cta={t.cta} items={t.menu} strings={{ nav: t.nav, open: t.open, close: t.close, external: t.external }} />
        </div>
      </header>
    </>
  )
}
