import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { list?: string[]; actions?: Action[]; missing?: string }> = ({ list, actions, missing, ...section }) => (
  <Section {...section}>
    {list && (
      <ul className="dots">
        {list.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    )}
    <Buttons actions={actions} />
    {missing && (
      <Missing>
        <Md>{missing}</Md>
      </Missing>
    )}
  </Section>
)

/** Text beside one or two photos, never shown larger than they are. */
export const Photo: React.FC<SectionProps & { images: Media[]; list?: string[]; actions?: Action[] }> = ({ images, list, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="dots dots-two">
            {list.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <div className="photos">
        {images.map((m) => (
          <Picture key={m.id} media={m} />
        ))}
      </div>
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {actions && (
      <div className="after">
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
