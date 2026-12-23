'use client'

import React, { useState } from 'react'
import { Picture } from '@/components/Picture'
import type { Item, Range } from '@/types'

/** Mail programs expect CRLF between the lines of a mailto body. */
const lines = (s: string) => encodeURIComponent(s.replace(/\n/g, '\r\n'))

const mail = (email: string, i: Item) =>
  `mailto:${email}?subject=${encodeURIComponent(`Închiriere: ${i.name}`)}&body=${lines(
    `Bună ziua,\n\nVreau să închiriez: ${i.name} (${i.brand}).\nPerioada: \nTelefonul meu: \n\nVă rog să îmi spuneți prețul și dacă este disponibil.\n`,
  )}`

/** Every machine by kind of work, with the company's own list of brands as a filter. */
export function EquipmentList({ groups, items, email }: Range & { email: string }) {
  const [brand, setBrand] = useState<string | null>(null)
  const brands = [...new Set(items.map((i) => i.brand))].sort((a, b) => a.localeCompare(b, 'ro'))
  const shown = items.filter((i) => !brand || i.brand === brand)
  const choice = (label: string, value: string | null, count: number) => (
    <li key={label}>
      <button aria-pressed={brand === value} onClick={() => setBrand(value)} type="button">
        {label} <span>{count}</span>
      </button>
    </li>
  )
  return (
    <div className="wrap equipment">
      <div aria-labelledby="branduri" className="brands" role="group">
        <h2 id="branduri">Branduri</h2>
        <ul>
          {choice('Toate', null, items.length)}
          {brands.map((b) => choice(b, b, items.filter((i) => i.brand === b).length))}
        </ul>
        <p aria-live="polite" className="sr">
          {brand && `${brand}: ${shown.length === 1 ? 'un utilaj' : `${shown.length} utilaje`}`}
        </p>
      </div>
      {groups
        .map((g) => ({ ...g, items: shown.filter((i) => i.group === g.id) }))
        .filter((g) => g.items.length)
        .map((g) => (
          <section id={g.id} key={g.id}>
            <h2>{g.title}</h2>
            <ul className="cards">
              {g.items.map((i) => (
                <li className="card" id={i.id} key={i.id}>
                  <Picture media={i.image} sizes="(min-width: 60rem) 17rem, (min-width: 40rem) 30vw, 45vw" />
                  <h3>{i.name}</h3>
                  <p>{i.brand}</p>
                  {i.note && <p className="muted">{i.note}</p>}
                  <p className="card-mail">
                    <a href={mail(email, i)}>
                      Preț pe e-mail<span className="sr">: {i.name}</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  )
}
