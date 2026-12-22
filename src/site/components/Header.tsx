import React from 'react'
import { MENU, SCHOOL } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={60} src="/sigla.webp" width={61} />
        <span>
          Centrul Județean de Cultură
          <b>Dâmbovița</b>
        </span>
      </a>
      <SiteMenu cta={{ label: 'Înscriere la școală', href: `${SCHOOL}#inscriere` }} items={MENU} />
    </div>
  </header>
)
