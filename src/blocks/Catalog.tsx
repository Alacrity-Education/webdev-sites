import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { PreprintedDrawing } from './drawings'

type Item = { id: string; title: string; media?: Media; text: string[]; bullets?: string[]; after?: string[]; drawing?: 'preprinted' }

/** The products, one under another, with the list of them at the side as on the original page. */
export const Catalog: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="wrap band band-first catalog">
    <nav aria-label="Produsele de pe această pagină">
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`}>{i.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    <div>
      {items.map((i) => (
        <section id={i.id} key={i.id}>
          <h2>{joined(i.title)}</h2>
          {i.media && <Picture media={i.media} />}
          <Paragraphs text={i.text} />
          {i.bullets && (
            <ul className="bullets">
              {i.bullets.map((b) => (
                <li key={b}>
                  <Md>{b}</Md>
                </li>
              ))}
            </ul>
          )}
          <Paragraphs text={i.after} />
          {i.drawing && <PreprintedDrawing />}
        </section>
      ))}
    </div>
  </div>
)
