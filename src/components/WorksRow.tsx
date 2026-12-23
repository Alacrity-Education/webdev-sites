import React from 'react'
import { getGlobal } from '@/data/site'
import { joined } from './Md'

export type Work = { id: string; title: string; drawing: string; width: number }

/** The five works the company names, as simple drawings of their kind, standing on one ground line.
 *  Every drawing is 300 units high, so sharing the row by width keeps them at one scale. */
export async function WorksRow() {
  const { items, note } = await getGlobal<{ items: Work[]; note: string }>('works')
  return (
    <>
      <ul aria-label="Lucrări reprezentative" className="skyline">
        {items.map((w) => (
          <li key={w.id} style={{ '--w': w.width } as React.CSSProperties}>
            <a href={`/lucrari-reprezentative#${w.id}`}>
              <span className="drawing">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" height={300} src={w.drawing} width={w.width} />
              </span>
              <span className="name">{joined(w.title)}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="skyline-note">
        <span className="wrap">Lucrări reprezentative. {note}</span>
      </p>
    </>
  )
}
