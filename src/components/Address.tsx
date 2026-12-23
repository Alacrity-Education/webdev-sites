import React from 'react'
import type { Contact } from '@/types'
import { joined } from './Md'

/** Company, address and the details the company still has to supply. */
export const Address: React.FC<{ c: Contact }> = ({ c }) => (
  <address>
    <p>
      <strong>{c.name}</strong>
    </p>
    <p>{c.role}</p>
    {c.address.map((l) => (
      <p key={l}>{joined(l)}</p>
    ))}
    {c.missing.map((m) => (
      <p key={m}>
        {m}: <span className="todo">de completat</span>
      </p>
    ))}
  </address>
)
