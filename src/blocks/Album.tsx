import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons } from '@/components/Md'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { title: string; text?: string; photos: Photo[]; numbered?: boolean }

/** Captioned photos. `sets` splits them by building; `numbered` when they show the order of the work.
 *  `plans` shows drawings uncropped, `small` keeps little pictures at their own size. */
export const Album: React.FC<SectionProps & { photos?: Photo[]; numbered?: boolean; plans?: boolean; small?: boolean; sets?: Set[]; actions?: Action[] }> = ({
  photos,
  numbered,
  plans,
  small,
  sets,
  actions,
  ...section
}) => (
  <Section {...section}>
    {photos && (
      <div className={[plans && 'plans', small && 'small'].filter(Boolean).join(' ') || undefined}>
        <Gallery numbered={numbered} photos={photos} />
      </div>
    )}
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
