'use client'

import React, { useState } from 'react'
import type { DewTable } from '@/blocks/Dew'

const ro = (n: number) => String(n).replace('.', ',').replace('-', '−')

/** The company's dew point table: pick the temperature and the humidity, or read the table itself. */
export function DewPoint({ table }: { table: DewTable }) {
  // The example given in the text under the table: 23 °C and 70 %.
  const [t, setT] = useState(23)
  const [h, setH] = useState(70)
  const col = table.humidity.indexOf(h)
  const value = table.rows.find((r) => r.t === t)!.values[col]!
  return (
    <div className="dew">
      <div className="dew-form">
        <label>
          Temperatura din cameră
          <select onChange={(e) => setT(Number(e.target.value))} value={t}>
            {table.rows.map((r) => (
              <option key={r.t} value={r.t}>
                {r.t} °C
              </option>
            ))}
          </select>
        </label>
        <label>
          Umiditatea aerului
          <select onChange={(e) => setH(Number(e.target.value))} value={h}>
            {table.humidity.map((x) => (
              <option key={x} value={x}>
                {x}%
              </option>
            ))}
          </select>
        </label>
        <p aria-live="polite" className="dew-result">
          Punctul de rouă: <strong>{ro(value)} °C</strong>
          <span>Pe obiectele mai reci de atât apare condens.</span>
        </p>
      </div>
      <p className="dew-caption">Punctul de rouă, în °C, după temperatura camerei (pe rânduri) și umiditatea aerului (pe coloane):</p>
      <div aria-label="Tabelul punctului de rouă" className="dew-scroll" role="region" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <td />
              {table.humidity.map((x) => (
                <th data-on={x === h || undefined} key={x} scope="col">
                  {x}%
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r.t}>
                <th data-on={r.t === t || undefined} scope="row">
                  {r.t} °C
                </th>
                {r.values.map((v, i) => (
                  <td data-on={(r.t === t && i === col) || undefined} key={i}>
                    {ro(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
