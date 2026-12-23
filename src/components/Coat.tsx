import React from 'react'
import type { Treatment } from '@/types'

const SYMBOL: Partial<Record<Treatment['coat'], string>> = { nickel: 'Ni', silver: 'Ag', gold: 'Au', tin: 'Sn', copper: 'Cu', film: 'Al' }

/** A schematic section through a part: the base metal below, the layer above. Decorative, the name says the same. */
export const Coat: React.FC<{ coat: Treatment['coat'] }> = ({ coat }) => (
  <span aria-hidden="true" className={`coat coat-${coat}`}>
    <b>{SYMBOL[coat]}</b>
  </span>
)
