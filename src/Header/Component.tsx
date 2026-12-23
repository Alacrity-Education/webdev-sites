import React from 'react'

import { Logo } from '@/components/Logo'
import type { Contact, Lang, Ui } from '@/types'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

const NAMES: Record<Lang, string> = { ro: 'română', hu: 'magyar', it: 'italiano', uk: 'українська', en: 'English' }

export const Header: React.FC<{ ui: Ui; contact: Contact; lang: Lang; langs: { lang: Lang; href: string }[] }> = ({ ui, contact, lang, langs }) => {
  const t = ui.strings
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href={lang === 'ro' ? '/' : `/${lang}`}>
          <Logo alt={`Wegland Alpin, ${t.home}`} />
        </a>
        {/* Narrow screens only: the wide bar has this button in the menu itself. */}
        <a className="call" href={contact.phoneHref}>
          <span className="sr">
            {t.call}: {contact.phone}
          </span>
          <svg aria-hidden="true" fill="none" height="22" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="22">
            <path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
          </svg>
        </a>
        <SiteMenu
          cta={{ label: `${t.call}: ${contact.phone}`, href: contact.phoneHref }}
          extra={
            <div aria-label={t.languages} className="langs" role="group">
              {langs.map((v) => (
                <a aria-current={v.lang === lang ? 'true' : undefined} href={v.href} hrefLang={v.lang} key={v.lang} lang={v.lang}>
                  <span aria-hidden="true" className="code">
                    {v.lang}
                  </span>
                  <span className="name">{NAMES[v.lang]}</span>
                </a>
              ))}
            </div>
          }
          items={ui.menu}
          strings={{ nav: t.nav!, open: t.open!, close: t.close!, external: t.external! }}
        />
      </div>
    </header>
  )
}
