import React from 'react'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Every number, under its kind (landline, mobile). */
export const Phones: React.FC = async () => {
  const { phones } = await getClinic()
  return (
    <ul className="phones">
      {[...new Set(phones.map((p) => p.kind))].map((kind) => (
        <li key={kind}>
          <span>{kind}</span>
          {phones
            .filter((p) => p.kind === kind)
            .map((p) => (
              <a href={tel(p.number)} key={p.number}>
                {p.number}
              </a>
            ))}
        </li>
      ))}
    </ul>
  )
}
