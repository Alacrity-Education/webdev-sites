'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Item } from '@/types'
import { PickList } from './PickList'
import { products } from './request'

export type Group = { title: string; href: string; empty?: string; sections: { title: string; items: Item[] }[] }

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
/** The last vowels go, so "etuva" also finds "etuve" and "balanta" finds "balanțe". */
const stem = (w: string) => (w.length > 4 ? w.replace(/[aeiu]+$/, '') : w)

/** The whole range on one page, with a filter. */
export const Finder: React.FC<{ groups: Group[] }> = ({ groups }) => {
  const [q, setQ] = useState('')
  const words = plain(q).split(/\s+/).filter(Boolean).map(stem)
  const shown = words.length
    ? groups
        .map((g) => ({
          ...g,
          sections: g.sections
            .map((s) => ({ ...s, items: s.items.filter((i) => words.every((w) => plain(`${i.name} ${i.ask} ${s.title} ${g.title}`).includes(w))) }))
            .filter((s) => s.items.length),
        }))
        .filter((g) => g.sections.length || (g.empty && words.every((w) => plain(g.title).includes(w))))
    : groups
  const n = shown.reduce((a, g) => a + g.sections.reduce((b, s) => b + s.items.length, 0), 0)
  return (
    <>
      <form className="field" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="cauta">Căutați un produs</label>
        <div>
          <input autoComplete="off" id="cauta" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: centrifugă" type="search" value={q} />
        </div>
        <p aria-live="polite" className="status">
          {words.length > 0 && (n ? `${products(n)} găsit${n === 1 ? '' : 'e'}` : shown.length ? 'O categorie găsită' : 'Niciun rezultat. Sunați la 031 101 31 82.')}
        </p>
      </form>
      {shown.map((g) => (
        <section className="range" key={g.href}>
          <h2>
            <Link href={g.href}>{g.title}</Link>
          </h2>
          <div>
            {g.sections.map((s) => (
              <div key={s.title}>
                {g.sections.length > 1 || s.title !== 'Produse' ? <h3>{s.title}</h3> : null}
                <PickList items={s.items} />
              </div>
            ))}
            {g.empty && (
              <p>
                <Link href={g.href}>{g.empty}</Link>
              </p>
            )}
          </div>
        </section>
      ))}
    </>
  )
}
