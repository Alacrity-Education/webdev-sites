'use client'
import React, { useEffect, useMemo, useState } from 'react'
import type { DeviceGroup } from '@/types'

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()

/** The serviced devices, filtered by model, maker or kind while typing. `?q=` comes from the search box on other pages. */
export const Devices: React.FC<{ groups: DeviceGroup[] }> = ({ groups }) => {
  const [q, setQ] = useState('')
  useEffect(() => setQ(new URLSearchParams(location.search).get('q') ?? ''), [])
  const words = plain(q).split(/\s+/).filter(Boolean)
  const key = words.join(' ')
  const shown = useMemo(
    () =>
      groups
        .map((g) => ({
          ...g,
          items: g.items.filter((d) => {
            const text = plain(`${d.models} ${d.maker} ${g.title}`)
            const tight = text.replace(/[^a-z0-9]/g, '')
            return key.split(' ').every((w) => text.includes(w) || (w.replace(/[^a-z0-9]/g, '').length > 2 && tight.includes(w.replace(/[^a-z0-9]/g, ''))))
          }),
        }))
        .filter((g) => g.items.length),
    [groups, key],
  )
  const count = shown.reduce((n, g) => n + g.items.length, 0)
  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q">Model, producător sau tip de aparat</label>
        <input autoComplete="off" id="q" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: Siemens Multix" type="search" value={q} />
      </form>
      <p aria-live="polite" className="status">
        {!key ? '' : count === 0 ? 'Niciun aparat găsit. Sunați la 021\u00a0745\u00a005\u00a005 și spuneți-ne modelul.' : count === 1 ? 'Un rezultat' : `${count} ${count % 100 >= 20 || count % 100 === 0 ? 'de ' : ''}rezultate`}
      </p>
      {shown.map((g) => (
        <section className="devices" key={g.title}>
          <h2>{g.title}</h2>
          <ul>
            {g.items.map((d) => (
              <li key={d.models + d.maker}>
                <strong>{d.models}</strong>
                <span>{d.maker}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
