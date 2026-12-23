import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Bullets } from './Bullets'

type Service = { id: string; title: string; text: string[]; list?: string[]; image: Media }

export const Services: React.FC<{ items: Service[]; note: string }> = ({ items, note }) => (
  <section className="band band-first">
    <div className="wrap">
      <div className="services">
        {items.map((i) => (
          <article id={i.id} key={i.id}>
            <Picture media={i.image} />
            <div>
              <h2>{joined(i.title)}</h2>
              <Paragraphs text={i.text} />
              <Bullets items={i.list} />
            </div>
          </article>
        ))}
      </div>
      <p className="note">
        <Md>{note}</Md>
      </p>
    </div>
  </section>
)
