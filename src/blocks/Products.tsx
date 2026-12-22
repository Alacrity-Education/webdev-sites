import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Drawing } from '@/types'

/** One product group: the drawing beside the list of codes and names, as the company publishes them. */
export const Products: React.FC<{
  title: string
  id: string
  text?: string[]
  image: Drawing
  items: [code: string, name: string][]
  photos: string
}> = ({ title, id, text, image, items, photos }) => (
  <section className="band products" id={id}>
    <div className="wrap products-grid">
      <div className="tile">
        <Picture image={image} />
      </div>
      <div>
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <ul className={items.length > 8 ? 'codes codes-long' : 'codes'}>
          {items.map(([code, name]) => (
            <li key={code}>
              <strong>
                <span className="sr">Cod </span>
                {code}
              </strong>{' '}
              <span>{joined(name)}</span>
            </li>
          ))}
        </ul>
        <p className="actions">
          <A className="btn btn-line" href={photos}>
            Fotografii pe site-ul oficial
          </A>
        </p>
      </div>
    </div>
  </section>
)
