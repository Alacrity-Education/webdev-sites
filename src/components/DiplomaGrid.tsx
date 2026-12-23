'use client'
import React, { useState } from 'react'
import type { Diplomas } from '@/types'
import { Lightbox } from './Lightbox'
import { joined } from './Joined'
import { Photo } from './Photo'

/** The documents of one group; a click enlarges one, and the arrows go through that group. */
export const DiplomaGrid: React.FC<{ base: string; items: Diplomas['groups'][number]['items'] }> = ({ base, items }) => {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className="diplomas">
        {items.map((d, i) => (
          <li key={d.file}>
            <button onClick={() => setAt(i)} type="button">
              <span className="sr">Mărește: </span>
              <Photo photo={{ src: base + d.file, alt: d.title, width: d.width, height: d.height }}>
                <span className="photo-gone">Imaginea nu s-a încărcat</span>
              </Photo>
            </button>
            <h3>{joined(d.title)}</h3>
            <p>{joined(d.note)}</p>
          </li>
        ))}
      </ul>
      <Lightbox at={at} onClose={() => setAt(null)} slides={items.map((d) => ({ src: base + d.file, width: d.width, height: d.height, caption: `${d.title}. ${d.note}` }))} />
    </>
  )
}
