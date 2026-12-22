import React from 'react'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Both numbers, each with the doctor the clinic publishes beside it. */
export const Phones: React.FC = async () => (
  <ul className="phones">
    {(await getClinic()).phones.map((p) => (
      <li key={p.number}>
        <a href={tel(p.number)}>{p.number}</a>
        <span>{p.who}</span>
      </li>
    ))}
  </ul>
)
