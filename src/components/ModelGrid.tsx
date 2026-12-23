'use client'
import React, { useState } from 'react'
import type { Model } from '@/types'
import { AddButton } from './AddButton'
import { joined } from './Md'
import { requestLabel, Viewer } from './Viewer'

export type Shape = 'portrait' | 'photo' | 'lining' | 'fit' | 'square' | 'strip' | 'tall'

/** The models of one product group. `shape` sets the proportions of the picture area. */
export const ModelGrid: React.FC<{ items: Model[]; kind: string; shape: Shape }> = ({ items, kind, shape }) => {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className={`models models-${shape}`}>
        {items.map((m, i) => {
          const pic = m.thumb ?? m.image
          return (
            <li id={m.id} key={m.id}>
              <a
                className="model-photo"
                data-wide={shape === 'photo' && pic.width / pic.height > 1.7 ? true : undefined}
                href={m.image.url}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  setAt(i)
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={pic.alt} decoding="async" height={pic.height} loading="lazy" src={pic.url} width={pic.width} />
                <span className="sr">, vedeți fotografia mare</span>
              </a>
              <h3>{joined(m.name)}</h3>
              {m.note && <p className="model-note">{m.note}</p>}
              {m.facts && (
                <dl>
                  {m.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}:</dt> <dd>{joined(v)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <AddButton id={m.id} label={requestLabel(kind, m.name)} photo={m.image.url} />
            </li>
          )
        })}
      </ul>
      <Viewer at={at} items={items} kind={kind} setAt={setAt} />
    </>
  )
}
