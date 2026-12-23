import React from 'react'
import { getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'

export const Phones: React.FC = async () => (
  <ul className="phones">
    {(await getFirm()).phones.map((p) => (
      <li key={p.number}>
        <a href={tel(p.number)}>{p.number}</a> <span>{p.what}</span>
      </li>
    ))}
  </ul>
)
