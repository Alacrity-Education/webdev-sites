'use client'
import React, { useEffect, useState } from 'react'
import type { Portfolio } from '@/types'

/** The whole portfolio, narrowed to one kind of system by the buttons above it (or by ?sistem= in the address). */
export const PortfolioList: React.FC<Portfolio> = ({ kinds, clients }) => {
  const [kind, setKind] = useState<string | null>(null)
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('sistem')
    if (kinds.some((k) => k.key === asked)) setKind(asked)
  }, [kinds])
  const pick = (k: string | null) => {
    setKind(k)
    window.history.replaceState(null, '', k ? `?sistem=${k}` : window.location.pathname)
  }
  const count = (k: string) => clients.filter((c) => c.kinds.includes(k)).length
  const shown = kind ? clients.filter((c) => c.kinds.includes(kind)) : clients
  return (
    <div className="band">
      <div className="wrap">
        <div aria-label="Arată lucrările după sistem" className="filter" role="group">
          <button aria-pressed={!kind} onClick={() => pick(null)} type="button">
            Toate ({clients.length})
          </button>
          {kinds.map((k) => (
            <button aria-pressed={kind === k.key} key={k.key} onClick={() => pick(k.key)} type="button">
              {k.label} ({count(k.key)})
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr">
          {shown.length} {shown.length === 1 ? 'client afișat' : shown.length < 20 ? 'clienți afișați' : 'de clienți afișați'}
        </p>
        <ul className="clients clients-full clients-all">
          {shown.map((c) => (
            <li key={c.name}>
              <strong>{c.name}</strong>
              <span>{c.systems}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
