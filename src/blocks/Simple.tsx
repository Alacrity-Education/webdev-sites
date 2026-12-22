import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Drawing } from '@/drawings'
import { t } from '@/strings'
import type { Action } from '@/types'
import { Section, type SectionProps, Source } from './Section'

/** A marked place for a photo the company still has to supply. */
const PhotoSlot: React.FC<{ lang: SectionProps['lang']; text: string }> = ({ lang, text }) => (
  <p className="photo-slot">
    <strong>{t(lang).photo}</strong>
    <span>{text}</span>
  </p>
)

export const Split: React.FC<SectionProps & { body: string[]; drawing?: string; photo?: string; actions?: Action[]; source?: string }> = ({
  lang,
  title,
  body,
  drawing,
  photo,
  tone,
  id,
  actions,
  source,
}) => (
  <Section id={id} lang={lang} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs lang={lang} text={body} />
        <Buttons actions={actions} lang={lang} />
        <Source lang={lang}>{source}</Source>
      </div>
      {photo ? <PhotoSlot lang={lang} text={photo} /> : <Drawing className="split-drawing" name={drawing!} />}
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; source?: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Source lang={section.lang}>{source}</Source>
  </Section>
)

export const List: React.FC<SectionProps & { items: string[]; source?: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <ul className="beams">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    <Source lang={section.lang}>{source}</Source>
  </Section>
)

export const Steps: React.FC<SectionProps & { items: { title: string; text?: string }[]; actions?: Action[]; source?: string }> = ({ items, actions, source, ...section }) => (
  <Section {...section}>
    <ol className={`steps${items.some((i) => i.text) ? '' : ' steps-short'}`}>
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          {i.text && (
            <p>
              <Md lang={section.lang}>{i.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ol>
    <Buttons actions={actions} lang={section.lang} />
    <Source lang={section.lang}>{source}</Source>
  </Section>
)

export const Related: React.FC<SectionProps & { items: Action[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="related">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href} lang={section.lang}>
            {i.label}
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

/** Something the company still has to supply. */
export const Placeholder: React.FC<{ lang: SectionProps['lang']; text: string }> = ({ lang, text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>{t(lang).missing}</strong> <Md lang={lang}>{text}</Md>
    </p>
  </div>
)
