import React from 'react'
import { BOOKING_HOURS, DIRECTIONS, EMAIL, FACEBOOK, HOURS, PHONE } from '../facts'
import { Ext } from './ui'

export const ContactFacts = ({ booking }: { booking?: boolean }) => (
  <dl className="facts">
    <dt>Adresă</dt>
    <dd>
      Casa Memorială „Petre Ștefănescu-⁠Goangă”
      <br />
      Piața Poligon nr. 2, Brăila
      <br />
      <Ext href={DIRECTIONS}>Vezi pe hartă</Ext>
    </dd>
    <dt>Telefon/fax</dt>
    <dd>
      <a href={PHONE.href}>{PHONE.label}</a>
    </dd>
    <dt>E-⁠mail</dt>
    <dd>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </dd>
    <dt>Program</dt>
    <dd>{HOURS}</dd>
    {booking && (
      <>
        <dt>Înscrieri la plimbări</dt>
        <dd>{BOOKING_HOURS}</dd>
        <dt>Facebook</dt>
        <dd>
          <Ext href={FACEBOOK}>chirachiralinabraila</Ext>
        </dd>
      </>
    )}
  </dl>
)
