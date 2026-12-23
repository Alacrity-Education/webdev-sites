import Link from 'next/link'
import React from 'react'
import type { Machine } from '@/types'
import { minimum } from '@/utilities/cups'
import { joined } from './Md'
import { Picture } from './Picture'

export type CardMachine = Pick<Machine, 'slug' | 'name' | 'image' | 'short' | 'min' | 'people' | 'where'>

/** A machine in a list. No server-only imports: the picker uses it in the browser. */
export const MachineCard: React.FC<{ machine: CardMachine; where?: boolean }> = ({ machine: m, where }) => (
  <li className="card">
    <Picture alt="" media={m.image} />
    <h3>
      <Link href={`/espresoare/${m.slug}`}>{m.name}</Link>
    </h3>
    <p>{joined(m.short)}</p>
    {m.min && (
      <p className="min">
        În comodat <strong>{minimum(m.min)}</strong>
        {m.people && <span>Recomandat pentru {joined(m.people)}</span>}
        {where && <span>{m.where.length > 1 ? 'Office și HoReCa' : m.where[0] === 'office' ? 'Office' : 'HoReCa'}</span>}
      </p>
    )}
  </li>
)
