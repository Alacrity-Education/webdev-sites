'use client'
import React, { useState } from 'react'
import type { Size } from '@/types'

const range = ([a, b]: [number, number]) => (a === b ? `${a}` : `${a}–${b}`)
const number = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',')
const within = (v: string, [a, b]: [number, number]) => !v || (a <= +v && +v <= b)
const values = (ranges: [number, number][]) => [...new Set(ranges.flat())].sort((a, b) => a - b)

/** The size table, with two lists that leave only the versions for the chosen bars. */
export function SizeTable({ rows }: { rows: Size[] }) {
  const [disperser, setDisperser] = useState('')
  const [reinforcer, setReinforcer] = useState('')
  const shown = rows.filter((r) => within(disperser, r.disperser) && within(reinforcer, r.reinforcer))
  const chosen = [disperser && `disperser ${disperser}`, reinforcer && `reinforcer ${reinforcer}`].filter(Boolean).join(' and ')
  const pick = (label: string, value: string, set: (v: string) => void, options: number[]) => (
    <label>
      {label}
      <select onChange={(e) => set(e.target.value)} value={value}>
        <option value="">Any</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  )
  return (
    <div className="sizes">
      <div className="pick">
        {pick('Disperser', disperser, setDisperser, values(rows.map((r) => r.disperser)))}
        {pick('Reinforcer', reinforcer, setReinforcer, values(rows.map((r) => r.reinforcer)))}
        <p aria-live="polite">
          {shown.length
            ? `${shown.length} ${shown.length === 1 ? 'version' : 'versions'}${chosen ? ` for ${chosen}` : ''}`
            : `No version in the table for ${chosen}. Please call or write to us.`}
        </p>
      </div>
      {shown.length > 0 && (
        <table>
          <caption className="sr">Quick-Bind types, dimensions, weight and packing</caption>
          <thead>
            <tr>
              <th rowSpan={2} scope="col">Type</th>
              <th colSpan={2} scope="colgroup">Dimension</th>
              <th rowSpan={2} scope="col">Ø, mm</th>
              <th rowSpan={2} scope="col">Weight, kg per 1,000</th>
              <th colSpan={3} scope="colgroup">Packing, number per</th>
            </tr>
            <tr>
              <th scope="col">Disperser</th>
              <th scope="col">Reinforcer</th>
              <th scope="col">Roll</th>
              <th scope="col">Carton</th>
              <th scope="col">Pallet</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.type + r.diameter}>
                <th scope="row">{r.type}</th>
                <td data-label="Disperser">{range(r.disperser)}</td>
                <td data-label="Reinforcer">{range(r.reinforcer)}</td>
                <td data-label="Ø, mm">{r.diameter}</td>
                <td data-label="Kg per 1,000">{r.weight}</td>
                <td data-label="Per roll">{number(r.roll)}</td>
                <td data-label="Per carton">{number(r.carton)}</td>
                <td data-label="Per pallet">{number(r.pallet)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
