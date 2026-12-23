import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Bullets } from './Columns'

type Item = { id: string; title: string; text: string[]; lists: { label: string; items: string[] }[]; image: Media; caption: string }

/** The kinds of work in full: a photo of one finished job, then what is built and how. */
export const Services: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap">
      {items.map((i) => (
        <section className="service" id={i.id} key={i.id}>
          <figure>
            <Picture media={i.image} />
            <figcaption>
              <Md>{i.caption}</Md>
            </figcaption>
          </figure>
          <div className="prose">
            <h2>{joined(i.title)}</h2>
            <Paragraphs text={i.text} />
            {i.lists.map((l) => (
              <div key={l.label}>
                <h3>{l.label}</h3>
                <Bullets items={l.items} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
)
