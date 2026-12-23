import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Home: the two kinds of work side by side, each with a photo; the name is the link. */
export const Services: React.FC<SectionProps & { items: { name: string; text: string; image: Media; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.name}>
          <Picture media={s.image} />
          <h3>
            <A href={s.href}>{s.name}</A>
          </h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Services page: one kind of work, its parts as rows, a photo beside them. */
export const Service: React.FC<{ id: string; title: string; lead: string; items: string[]; image: Media; actions?: Action[] }> = ({ id, title, lead, items, image, actions }) => (
  <section className="band" id={id}>
    <div className="wrap service">
      <div>
        <h2>{joined(title)}</h2>
        <p className="lead">{joined(lead)}</p>
        <ul className="rows">
          {items.map((t) => (
            <li key={t}>{joined(t)}</li>
          ))}
        </ul>
        <Buttons actions={actions} />
      </div>
      <Picture media={image} />
    </div>
  </section>
)

/** How to ask for an offer. */
export const Offer: React.FC<SectionProps & { text: string[]; actions?: Action[] }> = ({ text, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      <Buttons actions={actions} />
    </div>
  </Section>
)
