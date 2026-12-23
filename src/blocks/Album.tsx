import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { id: string; title: string; photos: Photo[] }

/** Captioned photos, in one group or in several with a heading each. */
export const Album: React.FC<SectionProps & { photos?: Photo[]; sets?: Set[] }> = ({ photos, sets, ...section }) => (
  <Section {...section}>
    {photos && <Gallery photos={photos} />}
    {sets && (
      <div className="sets">
        {sets.map((s) => (
          <div id={s.id} key={s.id} style={{ '--n': s.photos.length } as React.CSSProperties}>
            <h2>{s.title}</h2>
            <Gallery photos={s.photos} />
          </div>
        ))}
      </div>
    )}
  </Section>
)
