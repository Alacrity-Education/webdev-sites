'use client'

import React, { useState } from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Item = { name: string; text?: string; image: Media }
type Group = { id: string; title: string; items: Item[] }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Every piece of equipment for hire, by kind, with a filter over names and details. */
export function Equipment({ groups, example, phone }: { groups: Group[]; example: string; phone: Action }) {
  const [text, setText] = useState('')
  const words = plain(text).split(/\s+/).filter(Boolean)
  const has = (s: string) => words.every((w) => plain(s).includes(w))
  const found = groups.map((g) => ({ ...g, items: g.items.filter((i) => has(`${i.name} ${i.text ?? ''}`)) })).filter((g) => g.items.length)
  // "compactare" names a kind, not a machine.
  const shown = found.length ? found : groups.filter((g) => has(g.title))
  const count = shown.reduce((n, g) => n + g.items.length, 0)
  const call = <a href={phone.href}>{phone.label}</a>

  return (
    <div className="wrap equipment">
      <form className="filter" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta">Căutați un utilaj</label>
        <input autoComplete="off" id="cauta" onChange={(e) => setText(e.target.value)} placeholder={`De exemplu: ${example}`} type="search" value={text} />
        <p aria-live="polite">
          {words.length === 0 ? null : count === 0 ? (
            <>Nu apare în listă. Întrebați la {call}.</>
          ) : count === 1 ? (
            'Un utilaj găsit.'
          ) : (
            `${count}${count % 100 >= 20 || count % 100 === 0 ? ' de' : ''} utilaje găsite.`
          )}
        </p>
      </form>
      {words.length === 0 && (
        <nav aria-label="Categorii de utilaje" className="jump">
          <ul>
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {shown.map((g) => (
        <section id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          <ul className="cards cards-tools">
            {g.items.map((i) => (
              <li className="card" key={i.name + i.text}>
                <Picture media={i.image} />
                <h3>{joined(i.name)}</h3>
                {i.text && <p>{joined(i.text)}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
