'use client'
import React, { useId, useState } from 'react'
import type { Dealers } from '@/types'
import { spaced } from '@/utilities/phone'

const tel = (n: string) => `tel:+4${n}`

/** Choose a county, get its distributor. A county without one leads to the company's own sales department. */
export const DealerPicker: React.FC<{ dealers: Dealers; sales: { label: string; href: string } }> = ({ dealers, sales }) => {
  const id = useId()
  const [county, setCounty] = useState('')
  const found = dealers.list.find((d) => d.county === county)
  const all = [...dealers.list.map((d) => d.county), ...dealers.none].sort((a, b) => a.localeCompare(b, 'ro'))
  return (
    <div className="picker">
      <label htmlFor={id}>Județul dumneavoastră</label>
      <select id={id} onChange={(e) => setCounty(e.target.value)} value={county}>
        <option value="">Alegeți județul</option>
        {all.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <div aria-live="polite" className="picker-result">
        {found ? (
          <p>
            <strong>{found.name}</strong>
            <a href={tel(found.phone)}>{spaced(found.phone)}</a>
          </p>
        ) : county ? (
          <p>
            <strong>Niciun distribuitor publicat pentru {county}</strong>
            <span>
              Sunați la departamentul Vânzări: <a href={sales.href}>{sales.label}</a>
            </span>
          </p>
        ) : null}
      </div>
    </div>
  )
}
