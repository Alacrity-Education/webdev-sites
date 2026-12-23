import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { PhotoRow } from '@/components/Picture'
import type { Action, Lang, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Work = { title: string; client: string; id?: string; text?: string[]; list?: string[]; photos?: Media[] }

/** Works carried out: what, for whom, how, with photos where the company shows them. */
export const Works: React.FC<SectionProps & { items: Work[]; photos?: Media[]; actions?: Action[]; lang: Lang }> = ({ items, photos, actions, lang, ...section }) => (
  <Section {...section}>
    {photos && <PhotoRow lang={lang} photos={photos} />}
    <ul className="works">
      {items.map((w) => (
        <li id={w.id} key={w.title + w.client}>
          <div className="work-head">
            <h3>{joined(w.title)}</h3>
            <p>{w.client}</p>
          </div>
          <div className="stack-s">
            <Paragraphs text={w.text} />
            {w.list && (
              <ul className="bullets">
                {w.list.map((t) => (
                  <li key={t}>{joined(t)}</li>
                ))}
              </ul>
            )}
            {w.photos && <PhotoRow lang={lang} photos={w.photos} />}
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
