import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photographs in groups. In a row all have the same height, and each keeps its own shape. */
export const Gallery: React.FC<SectionProps & { groups: { title: string; rows: { photos: Media[] }[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="photos-group" key={g.title}>
        <h3>{joined(g.title)}</h3>
        <div className="photos">
          {g.rows.map((r) => (
            <div className="photos-row" key={r.photos[0].id}>
              {r.photos.map((p) => (
                <div key={p.id} style={{ '--ar': (p.width / p.height).toFixed(3) } as React.CSSProperties}>
                  <Picture media={p} sizes="(min-width: 768px) 38rem, 92vw" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    ))}
  </Section>
)
