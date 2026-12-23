'use client'

import React, { useState } from 'react'
import { joined } from '@/components/Md'
import type { ProductGroup } from '@/types'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** A product list to tick, like a printed form. The ticked products open as an e-mail; nothing is sent from here. */
export const Order: React.FC<{ list: { groups: ProductGroup[] }; example: string; subject: string; email: string }> = ({ list, example, subject, email }) => {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [copied, setCopied] = useState(false)

  const words = plain(query).split(/\s+/).filter(Boolean)
  const groups = list.groups
    .map((g) => ({ ...g, items: g.items.filter((i) => words.every((w) => plain(`${g.title} ${i}`).includes(w))) }))
    .filter((g) => g.items.length)
  const found = groups.reduce((n, g) => n + g.items.length, 0)

  const toggle = (item: string) => {
    setCopied(false)
    setPicked((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]))
  }
  const lines = picked.map((i) => `- ${i}, cantitate: `).join('\r\n')
  const body = `Bună ziua,\r\n\r\nDoresc o ofertă pentru:\r\n${lines}\r\n\r\nNume / firmă: \r\nTelefon: \r\n`
  const mail = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  return (
    <section className="band" id="lista">
      <div className="wrap stack">
        <div className="section-head">
          <h2>Bifați ce vă trebuie</h2>
          <p>Lista bifată se deschide ca e-mail către {email}, unde completați cantitățile. Întrebați la telefon ce este disponibil acum, prețul și termenul.</p>
        </div>
        <div className="search">
          <label htmlFor="cauta">Căutați în listă</label>
          <input autoComplete="off" id="cauta" onChange={(e) => setQuery(e.target.value)} placeholder={`de exemplu: ${example}`} type="search" value={query} />
          <p aria-live="polite">{words.length > 0 && (found === 0 ? 'Niciun produs găsit. Sunați-ne și întrebați.' : found === 1 ? 'Un produs găsit' : `${found}${found % 100 > 19 || found % 100 === 0 ? ' de' : ''} produse găsite`)}</p>
        </div>
        <div className="form-groups">
          {groups.map((g) => (
            <fieldset key={g.title}>
              <legend>{g.title}</legend>
              {g.items.map((i) => (
                <label key={i}>
                  <input checked={picked.includes(i)} onChange={() => toggle(i)} type="checkbox" />
                  <span>{joined(i)}</span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        {picked.length > 0 && (
          <div className="picked" role="status">
            <strong>{picked.length === 1 ? 'Un produs bifat' : `${picked.length}${picked.length % 100 > 19 || picked.length % 100 === 0 ? ' de' : ''} produse bifate`}</strong>
            <a className="btn" href={mail}>
              Scrieți e-mailul
            </a>
            <button
              className="btn btn-line"
              onClick={() => navigator.clipboard.writeText(picked.join('\n')).then(() => setCopied(true), () => setCopied(false))}
              type="button"
            >
              {copied ? 'Lista este copiată' : 'Copiați lista'}
            </button>
            <button className="btn btn-line" onClick={() => setPicked([])} type="button">
              Debifați tot
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
