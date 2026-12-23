'use client'

import React, { useState } from 'react'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Item = { name: string; common?: string; image?: Media }
type Group = { id: string; title: string; items: Item[] }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Plants the company lists whose photo carries another photographer's mark: named, not shown. */
const NoPhoto = ({ items }: { items: Item[] }) =>
  items.length ? (
    <p className="no-photo">
      Fără fotografie aici:{' '}
      {items.map((i, n) => (
        <React.Fragment key={i.name}>
          {n > 0 && ', '}
          {i.common && `${i.common.toLowerCase()} `}
          {i.common ? '(' : ''}
          <i lang="la">{i.name}</i>
          {i.common ? ')' : ''}
        </React.Fragment>
      ))}
      .
    </p>
  ) : null

/** The plants in the company's gallery, by kind, with a filter over botanical and Romanian names. */
export function Plants({ groups, example, phone, whole }: { groups: Group[]; example: string; phone: Action; whole?: boolean }) {
  const [text, setText] = useState('')
  const words = plain(text).split(/\s+/).filter(Boolean)
  const has = (s: string) => words.every((w) => plain(s).includes(w))
  const found = groups.map((g) => ({ ...g, items: g.items.filter((i) => has(`${i.name} ${i.common ?? ''}`)) })).filter((g) => g.items.length)
  // "conifere" names a kind, not a plant.
  const shown = found.length ? found : groups.filter((g) => has(g.title))
  const count = shown.reduce((n, g) => n + g.items.length, 0)

  return (
    <div className="wrap plants">
      <form className="filter" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta">Căutați o plantă</label>
        <input autoComplete="off" id="cauta" onChange={(e) => setText(e.target.value)} placeholder={`De exemplu: ${example}`} type="search" value={text} />
        <p aria-live="polite">
          {words.length === 0 ? null : count === 0 ? (
            <>
              Nu apare în galerie. Întrebați la <a href={phone.href}>{phone.label}</a>.
            </>
          ) : count === 1 ? (
            'O plantă găsită.'
          ) : (
            `${count}${count % 100 >= 20 || count % 100 === 0 ? ' de' : ''} plante găsite.`
          )}
        </p>
      </form>
      {words.length === 0 && groups.length > 1 && (
        <nav aria-label="Grupe de plante" className="jump">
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
          <ul className={`cards cards-plants${whole ? ' cards-whole' : ''}`}>
            {g.items.map(
              (i) =>
                i.image && (
                  <li className="card" key={i.image.id}>
                    <Picture media={i.image} />
                    <h3>{i.common ?? <i lang="la">{i.name}</i>}</h3>
                    {i.common && i.name && (
                      <p>
                        <i lang="la">{i.name}</i>
                      </p>
                    )}
                  </li>
                ),
            )}
          </ul>
          <NoPhoto items={g.items.filter((i) => !i.image)} />
        </section>
      ))}
    </div>
  )
}
