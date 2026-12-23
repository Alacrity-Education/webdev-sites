import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** The phone key: one round turquoise key per number, like the start key of the copier. */
export const PhoneKey: React.FC<{ href: string; label: string; name?: string }> = ({ href, label, name }) => (
  <a className="phone-key" href={href}>
    <svg aria-hidden="true" height="44" viewBox="0 0 44 44" width="44">
      <circle cx="22" cy="22" fill="var(--key)" r="22" />
      <path
        d="M17.2 20.4a13 13 0 0 0 6.4 6.4l2.1-2.1a1 1 0 0 1 1-.25 11 11 0 0 0 3.4.55 1 1 0 0 1 1 1v3.4a1 1 0 0 1-1 1A16.5 16.5 0 0 1 13.600 13.900a1 1 0 0 1 1-1H18a1 1 0 0 1 1 1c0 1.2.2 2.35.55 3.4a1 1 0 0 1-.25 1z"
        fill="var(--ink)"
      />
    </svg>
    <span>
      {name && <small>{name}</small>}
      <strong>{label}</strong>
    </span>
  </a>
)

export async function ShopPhones() {
  const { shops } = await getGlobal<Contact>('contact')
  return (
    <div className="keys">
      {shops.map((s) => (
        <PhoneKey href={s.phone.href} key={s.id} label={s.phone.label} name={s.name} />
      ))}
    </div>
  )
}
