'use client'
import React from 'react'
import { useNow } from '../lib/useNow'
import { CHECKED_YMD, statusOf } from '../status'

export type Group = 'on' | 'off' | 'none'
type Item = { slug: string; start?: string; end?: string; node: React.ReactNode }

/** Splits the projects by today's date, so that one that ends moves by itself. */
export function ProjectList({ items, titles }: { items: Item[]; titles: Record<Group, { title: string; text?: string }> }) {
  const today = useNow()?.ymd ?? CHECKED_YMD
  const of = (g: Group) => items.filter((i) => (statusOf(i.start, i.end, today) ?? 'none') === g)
  return (
    <>
      {(['on', 'off', 'none'] as const).map((g) => {
        const list = of(g)
        return list.length ? (
          <section className="block" key={g}>
            <h2>{titles[g].title}</h2>
            {titles[g].text && <p>{titles[g].text}</p>}
            <ul className="cards three">{list.map((i) => <React.Fragment key={i.slug}>{i.node}</React.Fragment>)}</ul>
          </section>
        ) : null
      })}
    </>
  )
}
