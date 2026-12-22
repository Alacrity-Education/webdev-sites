import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Split: React.FC<{ title: string; text: string[]; image: Media; tone?: 'plain' | 'pale'; actions?: Action[] }> = ({ title, text, image, tone, actions }) => (
  <Section tone={tone}>
    <div className="split">
      <Picture media={image} sizes="(min-width: 56rem) 42rem, 100vw" />
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Plain lists beside each other, one for each kind of work. */
export const Lists: React.FC<SectionProps & { lists: { title: string; items: string[]; link?: Action }[] }> = ({ lists, ...section }) => (
  <Section {...section}>
    <div className="lists">
      {lists.map((l) => (
        <div key={l.title}>
          <h3>{l.title}</h3>
          <ul>
            {l.items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
          {l.link && (
            <p className="more">
              <Md>{`[${l.link.label}](${l.link.href})`}</Md>
            </p>
          )}
        </div>
      ))}
    </div>
  </Section>
)

/** Titles on the left, text on the right. */
export const Rows: React.FC<SectionProps & { items: { id?: string; title: string; role?: string; text: string[]; list?: string[] }[]; source?: string }> = ({ items, source, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="rows">
        {items.map((i) => (
          <div id={i.id} key={i.title}>
            <div>
              <H>{i.title}</H>
              {i.role && <p className="role">{i.role}</p>}
            </div>
            <div className="stack">
              <Paragraphs text={i.text} />
              {i.list && (
                <ul className="bullets">
                  {i.list.map((x) => (
                    <li key={x}>
                      <Md>{x}</Md>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
    </Section>
  )
}

export const Text: React.FC<SectionProps & { body: string[]; actions?: Action[] }> = ({ body, actions, ...section }) => (
  <Section {...section}>
    <div className="stack text">
      <Paragraphs text={body} />
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Something the studio still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </div>
)
