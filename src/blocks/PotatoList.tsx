'use client'

import React, { useEffect, useState } from 'react'
import { Picture } from '@/components/Picture'
import { POTATO_TRAITS, USES } from '@/data/potatoes'
import type { Potato, Use } from '@/types'

/** Variety cards, filtered by use. `/cartofi#consum` opens the page with that filter on. */
export function PotatoList({ potatoes }: { potatoes: Potato[] }) {
  const [use, setUse] = useState<Use | null>(null)

  useEffect(() => {
    const read = () => setUse(USES.find((u) => u.id === location.hash.slice(1))?.id ?? null)
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const count = (u: Use) => potatoes.filter((p) => p.uses.includes(u)).length
  const shown = use ? count(use) : potatoes.length

  return (
    <>
      <div aria-label="Destinația cartofilor" className="filter" role="group">
        <button aria-pressed={!use} onClick={() => setUse(null)} type="button">
          Toate soiurile <span>{potatoes.length}</span>
        </button>
        {USES.map((u) => (
          <button aria-pressed={use === u.id} id={u.id} key={u.id} onClick={() => setUse(u.id)} type="button">
            {u.label} <span>{count(u.id)}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr">
        {shown} soiuri afișate
      </p>
      <ul className="cards cards-potato">
        {potatoes.map((p) => (
          <li className="card" hidden={!!use && !p.uses.includes(use)} key={p.name}>
            <div className={p.cover ? 'shot' : 'packshot'}>
              <Picture media={p.image} />
            </div>
            <div className="card-text">
              <h3>{p.name}</h3>
              <ul className="tags">
                {USES.filter((u) => p.uses.includes(u.id)).map((u) => (
                  <li key={u.id}>{u.label}</li>
                ))}
              </ul>
              <dl className="traits">
                {p.traits.map((t, i) => (
                  <div key={POTATO_TRAITS[i]}>
                    <dt>{POTATO_TRAITS[i]}</dt>
                    <dd>{t}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
