import React from 'react'
import { getFirm } from '@/data/site'
import type { Strings } from '@/types'
import { shown, tel } from '@/utilities/phone'

export const Phones: React.FC<{ t: Strings }> = async ({ t }) => {
  const { phones, fax } = await getFirm()
  return (
    <ul className="phones">
      {phones.map((p) => (
        <li key={p}>
          <a href={tel(p)}>{shown(p, t.dial)}</a>
        </li>
      ))}
      <li>
        {t.fax}: <span className="nowrap">{shown(fax, t.dial)}</span>
      </li>
    </ul>
  )
}

export const Address: React.FC<{ t: Strings }> = async ({ t }) => {
  const { street, town } = await getFirm()
  return (
    <address>
      <span className="nowrap">{street}</span>
      <br />
      {town}, {t.county}
    </address>
  )
}
