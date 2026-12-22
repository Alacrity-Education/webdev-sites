import React from 'react'
import { CTA, NAV } from './nav'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="top">
    <div className="wrap">
      <a className="logo" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/sigla.webp" width={224} height={220} alt="" />
        <span>
          Teatrul
          <br />
          Tudor Vianu
          <br />
          <small>Giurgiu</small>
          <span className="sr">, prima pagină</span>
        </span>
      </a>
      <SiteMenu items={NAV} cta={CTA} />
    </div>
  </header>
)
