import React from 'react'
import { SortArt } from '@/components/SortArt'
import { getGlobal } from '@/data/site'
import type { Sorts as SortsData } from '@/types'
import { Section, type SectionProps } from './Section'

/** Every sort with its size and a drawing to scale (content/globals/sorts.json). */
export async function Sorts(section: SectionProps) {
  const { groups } = await getGlobal<SortsData>('sorts')
  return (
    <Section {...section}>
      <div className="sorts">
        {groups.map((g) => (
          <div id={g.id} key={g.id}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((s) => (
                <li id={s.id} key={s.name + s.size}>
                  <span className="heap">{s.art && <SortArt art={s.art} />}</span>
                  <span className="sort-text">
                    <strong>{s.name}</strong> {s.size && <span className={/\d/.test(s.size) ? 'nowrap' : undefined}>{s.size}</span>}
                    {s.note && <span className="sort-note">{s.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
