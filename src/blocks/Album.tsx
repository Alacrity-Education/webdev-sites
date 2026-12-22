import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons, Md } from '@/components/Md'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { title: string; id?: string; text?: string; photos: Photo[]; numbered?: boolean }

/** Photos. `sets` splits them into named groups. */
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
      <div className="set" id={s.id} key={s.title}>
        <h3>{s.title}</h3>
        {s.text && (
          <p>
            <Md>{s.text}</Md>
          </p>
        )}
        <Gallery numbered={s.numbered} photos={s.photos} />
      </div>
    ))}
    <Buttons actions={actions} quiet />
  </Section>
)
