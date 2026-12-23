import React from 'react'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'

export type ContactInfo = {
  name: string
  motto: string
  phones: Action[]
  email: string
  person: string
  address: string[]
  map: string
}
export const getContact = () => getGlobal<ContactInfo>('contact')

export const Phones: React.FC<{ phones: Action[] }> = ({ phones }) => (
  <ul>
    {phones.map((p) => (
      <li key={p.href}>
        <a href={p.href}>{p.label}</a>
      </li>
    ))}
  </ul>
)
