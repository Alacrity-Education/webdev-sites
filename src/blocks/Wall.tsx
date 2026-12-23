import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined, Paragraphs } from '@/components/Md'
import type { Photo } from '@/types'

type Album = { title?: string; text?: string[]; rows: Photo[][] }

/** One group of works: heading on white, then the photos on the dark wall. */
export const Wall: React.FC<{ title: string; id: string; text?: string[]; albums: Album[] }> = ({ title, id, text, albums }) => (
  <section className="wall" id={id}>
    <div className="wrap wall-head">
      <h2>{joined(title)}</h2>
      <Paragraphs text={text} />
    </div>
    {albums.map((a, i) => (
      <div key={i}>
        {a.title && (
          <div className="wrap wall-head">
            <h3>{joined(a.title)}</h3>
            <Paragraphs text={a.text} />
          </div>
        )}
        <div className="night">
          <div className="wrap">
            <Gallery rows={a.rows} />
          </div>
        </div>
      </div>
    ))}
  </section>
)
