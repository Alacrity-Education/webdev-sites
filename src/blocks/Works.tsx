import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Work = { id: string; title: string; client: string; photos: Photo[] }

/** Executed works: the work and its client on the left, its photos on the right, near their own size. */
export const Works: React.FC<SectionProps & { works: Work[] }> = ({ works, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {works.map((w) => (
        <li id={w.id} key={w.id}>
          <div>
            <h2>{joined(w.title)}</h2>
            <p>
              Client: <strong>{w.client}</strong>
            </p>
          </div>
          <div className="works-photos">
            {w.photos.map((p) => (
              <figure className={p.image.width < 400 ? 'small' : undefined} key={p.image.id}>
                <Picture focus={p.focus} media={p.image} />
                {p.caption && <figcaption>{joined(p.caption)}</figcaption>}
              </figure>
            ))}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
