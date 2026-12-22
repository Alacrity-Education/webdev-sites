import React from 'react'
import { MENU } from '../facts'
import { SiteMenu } from './SiteMenu'

export const Header = () => (
  <header className="head">
    <div className="wrap head-row">
      <a className="brand" href="/">
        <img alt="" height={56} src="/sigla.svg" width={54} />
        <span>
          Centrul Cultural și de Agrement
          <b>Chira Chiralina Brăila</b>
        </span>
      </a>
      <SiteMenu items={MENU} />
    </div>
  </header>
)
