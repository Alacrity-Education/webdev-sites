import React from 'react'
import { joined } from '@/components/Md'
import type { Work } from '@/components/WorksRow'
import { getGlobal } from '@/data/site'

/** The works by name, each with the drawing of its kind. */
export async function Works() {
  const { items, note } = await getGlobal<{ items: Work[]; note: string }>('works')
  return (
    <section className="band">
      <div className="wrap stack">
        <ul className="works">
          {items.map((w) => (
            <li id={w.id} key={w.id} style={{ '--w': w.width } as React.CSSProperties}>
              <span className="tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" height={300} src={w.drawing} width={w.width} />
              </span>
              <h2>{joined(w.title)}</h2>
            </li>
          ))}
        </ul>
        <p className="note">{note}</p>
      </div>
    </section>
  )
}
