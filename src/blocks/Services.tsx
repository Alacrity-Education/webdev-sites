import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'

/** `colour`: which of the three books of the logo gives the colour of its file on the front page. */
export type Service = { id: string; title: string; basis: string; colour: 'orange' | 'amber' | 'brown'; text: string[]; image?: PhotoData }

/** Every operation in one ruled list: name and legal basis, then what it means. */
export const Services: React.FC<{ items: Service[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap services">
      {items.map((s) => (
        <section id={s.id} key={s.id}>
          <div>
            <h2>{joined(s.title)}</h2>
            <p className="basis">{joined(s.basis)}</p>
          </div>
          <div className="prose">
            <Paragraphs text={s.text} />
            {s.image && <Photo photo={s.image} />}
          </div>
        </section>
      ))}
    </div>
  </div>
)
