import React from 'react'
import { Buttons, Md, Paragraphs, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps, Source } from './Section'

type Shot = { photo: Photo; caption?: string }

export const Photos: React.FC<SectionProps & { photos: Shot[]; small?: boolean; source?: string }> = ({ photos, small, source, ...section }) => (
  <Section {...section}>
    <ul className={small ? 'photos photos-small' : 'photos'}>
      {photos.map(({ photo, caption }) => (
        <li key={photo.id}>
          <Picture caption={caption} photo={photo} sizes={small ? '(min-width: 60rem) 26vw, (min-width: 36rem) 46vw, 92vw' : '(min-width: 48rem) 46vw, 92vw'} />
        </li>
      ))}
    </ul>
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </Section>
)

/** A photograph beside a text and a few figures, each figure with its source below. */
export const Feature: React.FC<{ title: string; text: string[]; figures?: { value: string; label: string }[]; source: string; actions?: Action[]; photo: Photo; caption: string }> = ({ title, text, figures, source, actions, photo, caption }) => (
  <Section tone="pale">
    <div className="feature">
      <Picture caption={caption} photo={photo} sizes="(min-width: 60rem) 45vw, 92vw" />
      <div className="stack">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {figures && (
          <dl className="figures">
            {figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Source>
          <Md>{source}</Md>
        </Source>
        <Buttons actions={actions} outlined />
      </div>
    </div>
  </Section>
)
