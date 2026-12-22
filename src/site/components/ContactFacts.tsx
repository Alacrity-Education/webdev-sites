import React from 'react'
import { EMAIL, MAP, PHONE } from '../facts'
import { OpenNow } from './OpenNow'
import { Ext } from './ui'

export const ContactFacts = () => (
  <dl className="facts">
    <dt>Adresă</dt>
    <dd>
      Str. Al. Ioan Cuza nr.{' '}15, 130007 Târgoviște, Dâmbovița
      <br />
      <Ext href={MAP}>Caută pe Google Maps</Ext>
    </dd>
    <dt>Telefon/fax</dt>
    <dd>
      <a href={PHONE.href}>{PHONE.label}</a>
    </dd>
    <dt>E-mail</dt>
    <dd>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </dd>
    <dt>Program</dt>
    <dd>
      Luni–vineri, 8:00–⁠16:00
      <OpenNow />
    </dd>
  </dl>
)
