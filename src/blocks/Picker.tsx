'use client'

import React, { useState } from 'react'
import { Draw } from '@/components/Draw'
import { joined } from '@/components/Md'
import { toggle, useOfferList } from '@/utilities/offerList'

export type Group = { title?: string; short?: string; items: { name: string; drawing?: string; alt?: string }[] }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Products to tick for the offer list, in groups, with filters by group and by words when `filter` is set. */
export function Picker({ groups, filter }: { groups: Group[]; filter?: boolean }) {
  const chosen = useOfferList()
  const [group, setGroup] = useState<string>()
  const [query, setQuery] = useState('')
  const words = plain(query).split(/\s+/).filter(Boolean)
  const shown = groups
    .filter((g) => !group || g.title === group)
    .map((g) => ({ ...g, items: g.items.filter((i) => words.every((w) => plain(i.name).includes(w))) }))
    .filter((g) => g.items.length)
  const count = (gs: Group[]) => gs.reduce((n, g) => n + g.items.length, 0)
  const found = count(shown)

  return (
    <div className="picker">
      {filter && (
        <div className="filters">
          <label className="search">
            <span>Căutați după tip, presiune sau material</span>
            <input onChange={(e) => setQuery(e.target.value)} placeholder="de exemplu: PN16" type="search" value={query} />
          </label>
          <div aria-label="Tipul" className="chips" role="group">
            {[undefined, ...groups].map((g) => (
              <button aria-pressed={group === g?.title} key={g?.title ?? ''} onClick={() => setGroup(g?.title)} type="button">
                {g ? (g.short ?? g.title) : 'Toate'} <span>{count(g ? [g] : groups)}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="muted">
            {found ? (found === 1 ? 'Un produs' : `${found}${found % 100 >= 20 ? ' de' : ''} produse`) : 'Niciun produs nu se potrivește. Încercați alt cuvânt sau sunați-ne.'}
          </p>
        </div>
      )}
      {shown.map((g) => (
        <section key={g.title ?? ''}>
          {g.title && <h3>{g.title}</h3>}
          <ul className={g.items[0]!.drawing ? 'picks picks-drawn' : 'picks'}>
            {g.items.map((i) => (
              <li key={i.name}>
                <label>
                  {i.drawing && <Draw drawing={{ file: i.drawing, alt: i.alt ?? '' }} height={180} width={240} />}
                  <span className="pick-name">
                    <input checked={chosen.includes(i.name)} onChange={() => toggle(i.name)} type="checkbox" />
                    <span>{joined(i.name)}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
