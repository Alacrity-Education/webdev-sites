import React from 'react'
import { getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'

export const Phones: React.FC = async () => {
  const { phones, fax } = await getFirm()
  return (
    <ul className="phones">
      {phones.map((p) => (
        <li key={p.number}>
          <a href={tel(p.number)}>{p.number}</a> {p.what}
        </li>
      ))}
      <li>
        <span className="nowrap">{fax}</span> fax
      </li>
    </ul>
  )
}
