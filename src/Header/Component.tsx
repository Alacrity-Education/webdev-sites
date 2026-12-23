import React from 'react'
import { getMenu, getSite } from '@/data/site'
import { UI } from '@/i18n'
import { today } from '@/utilities/site'
import { HeaderPhone, Nav } from './Nav'
import './site-menu.css'

const t = UI.ro

export async function Header() {
  const [site, menu] = [await getSite(), await getMenu()]
  return (
    <header className="site-header">
      <a className="skip" href="#continut">
        {t.skip}
      </a>
      <div className="wrap bar">
        <a aria-label={`${site.name}, ${t.homePage}`} className="logo" href={site.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height="60" src="/mark.svg" width="60" />
          <span>
            {site.name}
            <small>{site.since}</small>
          </span>
        </a>
        <HeaderPhone call={t.call} units={site.units} />
        <Nav built={today()} cta={menu.cta} items={menu.items} strings={t.menu} />
      </div>
    </header>
  )
}
