import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Drawings beside the text they belong to. A drawing opens at full size when clicked. */
export const Figures: React.FC<SectionProps & { text?: string[]; list?: string[]; more?: { title: string; list: string[] }; figures: { image: Media; caption: string }[] }> = ({ text, list, more, figures, title, actions, ...section }) => (
  <Section {...section}>
    <div className="figures">
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs list={list} text={text} />
        {more && (
          <>
            <h3>{joined(more.title)}</h3>
            <Paragraphs list={more.list} />
          </>
        )}
        <Buttons actions={actions} />
      </div>
      <div className="figures-side">
        {figures.map((f) => (
          <figure key={f.image.id}>
            <a href={f.image.url}>
              <span className="sr">Deschideți desenul la mărimea întreagă: </span>
              <Picture media={f.image} />
            </a>
            <figcaption>{joined(f.caption)}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </Section>
)
