'use client'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import type { Deal } from '@/types'
import { NO_FILTERS, roomChoices, writeFilters } from './filters'

export type SearchKind = { key: string; slug: string; label: string; zones: Record<Deal, string[]> }
const ROOT = { v: '/vanzari', i: '/inchirieri' }

/** The search on the front page. It opens the matching list with the filters set. */
export const Search: React.FC<{ kinds: SearchKind[] }> = ({ kinds }) => {
  const router = useRouter()
  const [deal, setDeal] = useState<Deal>('v')
  const [key, setKey] = useState('apartament')
  const [f, setF] = useState(NO_FILTERS)
  const kind = kinds.find((k) => k.key === key)!
  const zones = kind.zones[deal]
  const rooms = roomChoices(key)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value })
  return (
    <form
      aria-label="Căutare oferte"
      className="search"
      onSubmit={(e) => {
        e.preventDefault()
        const zona = zones.includes(f.zona) ? f.zona : ''
        const camere = rooms?.some(([v]) => v === f.camere) ? f.camere : ''
        router.push(`${ROOT[deal]}/${kind.slug}${writeFilters({ ...f, zona, camere })}`)
      }}
    >
      <fieldset className="deal">
        <legend className="sr">Tranzacția</legend>
        {(['v', 'i'] as const).map((d) => (
          <label key={d}>
            <input checked={deal === d} name="deal" onChange={() => setDeal(d)} type="radio" value={d} />
            <span>{d === 'v' ? 'De vânzare' : 'De închiriat'}</span>
          </label>
        ))}
      </fieldset>
      <label className="wide">
        Tipul proprietății
        <select onChange={(e) => setKey(e.target.value)} value={key}>
          {kinds.map((k) => (
            <option key={k.key} value={k.key}>
              {k.label}
            </option>
          ))}
        </select>
      </label>
      <label className={rooms ? undefined : 'wide'}>
        Zona
        <select onChange={set('zona')} value={zones.includes(f.zona) ? f.zona : ''}>
          <option value="">Toate zonele</option>
          {zones.map((z) => (
            <option key={z}>{z}</option>
          ))}
        </select>
      </label>
      {rooms && (
        <label>
          Camere
          <select onChange={set('camere')} value={rooms.some(([v]) => v === f.camere) ? f.camere : ''}>
            <option value="">Oricâte</option>
            {rooms.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        {deal === 'i' ? 'Chirie maximă, €' : 'Preț maxim, €'}
        <input autoComplete="off" inputMode="numeric" onChange={set('pret')} value={f.pret} />
      </label>
      <label>
        Suprafață minimă, m²
        <input autoComplete="off" inputMode="numeric" onChange={set('mp')} value={f.mp} />
      </label>
      <button className="btn wide" type="submit">
        Caută
      </button>
    </form>
  )
}
