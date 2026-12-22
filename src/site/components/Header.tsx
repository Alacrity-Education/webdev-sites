import React from 'react'
import { projects, species, type Lang } from '../content'
import { cta, menuEn, menuRo } from '../facts'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export async function Header({ lang }: { lang: Lang }) {
  const [p, s] = [await projects(), await species()]
  return (
    <header className="head">
      <div className="wrap head-row">
        <a aria-label={lang === 'ro' ? 'ACDB, prima pagină' : 'ACDB, home page'} className="brand" href={lang === 'ro' ? '/' : '/en'}>
          <img alt="" height={264} src="/acdb.svg" width={298} />
          <span>ACDB</span>
        </a>
        <SiteMenu
          cta={cta(lang)}
          extra={<LangSwitch lang={lang} />}
          items={lang === 'ro' ? menuRo(p, s) : menuEn(p, s)}
          strings={
            lang === 'ro'
              ? undefined
              : { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' }
          }
        />
      </div>
    </header>
  )
}
