import React from 'react'
import { Bay, type Kind } from '@/components/Bay'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Item = { id: string; kind: Kind; title: string; text: string[]; list?: string[]; image?: Media; missing?: string }

/** The smaller products, one row each: its bay of the house, the text, a photo where the firm has one. */
export const Products: React.FC<{ items: Item[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap products">
      {items.map((i) => (
        <article className={i.image ? 'with-photo' : undefined} id={i.id} key={i.id}>
          <div className="tile">
            <Bay kind={i.kind} />
          </div>
          <div className="prose">
            <h2>{i.title}</h2>
            <Paragraphs list={i.list} text={i.text} />
            {i.missing && (
              <p className="placeholder">
                <strong>De completat:</strong> {joined(i.missing)}
              </p>
            )}
          </div>
          {i.image && <Picture media={i.image} sizes="(min-width: 60rem) 24rem, 100vw" />}
        </article>
      ))}
    </div>
  </section>
)
