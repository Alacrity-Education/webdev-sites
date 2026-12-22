import React from 'react'
import { NAV, NAV_EN } from './nav'
import { SiteMenu } from './SiteMenu'

export const Header = ({ lang = 'ro' }: { lang?: 'ro' | 'en' }) => {
  const en = lang === 'en'
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href={en ? '/en' : '/'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.svg" width={260} height={310} alt="" />
          <span>
            {en ? '“Prichindel” Puppet Theatre' : 'Teatrul de Păpuși „Prichindel”'} <small>Alba Iulia</small>
          </span>
        </a>
        <SiteMenu
          items={en ? NAV_EN : NAV}
          strings={en ? { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' } : undefined}
          extra={
            <a className="lang" href={en ? '/' : '/en'} lang={en ? 'ro' : 'en'} hrefLang={en ? 'ro' : 'en'}>
              {en ? 'Română' : 'English'}
            </a>
          }
        />
      </div>
    </header>
  )
}
