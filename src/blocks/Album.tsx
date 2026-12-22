import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons } from '@/components/Md'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { title: string; text?: string; photos: Photo[]; numbered?: boolean }

/** Photos of one kind of building. `sets` splits them by building; `numbered` when they show the order of the work. */
export const Album: React.FC<SectionProps & { photos?: Photo[]; numbered?: boolean; sets?: Set[]; actions?: Action[] }> = ({
  photos,
  numbered,
  sets,
  actions,
  ...section
}) => (
  <Section {...section}>
    {photos && <Gallery numbered={numbered} photos={photos} />}
    {sets?.map((s) => (
      <div className="set" key={s.title}>
        <h3>{s.title}</h3>
        {s.text && <p>{s.text}</p>}
        <Gallery numbered={s.numbered} photos={s.photos} />
      </div>
    ))}
    <Buttons actions={actions} />
  </Section>
)
