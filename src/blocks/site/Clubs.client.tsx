'use client'
import React, { useDeferredValue, useState } from 'react'

import { count } from '@/components/site/dates'
import type { Club } from '@/components/site/content'

/** "Știucă" is found by "stiuca". */
const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const FISHING = /pesc|crap|carp|fish|spinning|feeder/

export const ClubFilter: React.FC<{ clubs: Club[] }> = ({ clubs }) => {
  const [text, setText] = useState('')
  const [county, setCounty] = useState('')
  const [fishing, setFishing] = useState(false)
  const query = plain(useDeferredValue(text).trim())
  const shown = clubs.filter(
    (c) =>
      (!county || c.county === county) &&
      (!fishing || FISHING.test(plain(c.name))) &&
      plain(`${c.name} ${c.town}`).includes(query),
  )
  const counties = [...new Set(clubs.map((c) => c.county))]
  return (
    <>
      <div className="filters">
        <label>
          Nume sau localitate
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
        </label>
        <label>
          Județ
          <select value={county} onChange={(e) => setCounty(e.target.value)}>
            <option value="">Toate județele</option>
            {counties.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="filters__check">
          <input type="checkbox" checked={fishing} onChange={(e) => setFishing(e.target.checked)} />
          Doar cluburi cu pescuitul în denumire
        </label>
        <p role="status" className="filters__count">
          {count(shown.length, 'Un club', 'cluburi')}
        </p>
      </div>
      {shown.length === 0 ? (
        <p>Niciun club din listă nu corespunde căutării.</p>
      ) : (
        <table className="table">
          <caption className="sr-only">Cluburi sportive cu secții de pescuit sportiv, lista din octombrie 2021</caption>
          <thead>
            <tr>
              <th scope="col">Club</th>
              <th scope="col">Localitate</th>
              <th scope="col">Județ</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((c) => (
              <tr key={c.name + c.town}>
                <td data-label="Club">{c.name}</td>
                <td data-label="Localitate">{c.town}</td>
                <td data-label="Județ">{c.county}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
