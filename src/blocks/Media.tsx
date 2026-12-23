import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps, Source } from './Section'
import { type Common, End } from './Simple'

/** A photo beside a title and a few paragraphs. */
export const Feature: React.FC<Common & { image: Media }> = ({ image, title, text, missing, actions, source, ...section }) => (
  <Section {...section}>
    <div className="feature">
      <Picture media={image} />
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <End actions={actions} missing={missing} source={source} />
      </div>
    </div>
  </Section>
)

type Card = { title: string; text: string; image: Media; href: string }

export const Cards: React.FC<SectionProps & { items: Card[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title}>
          <Picture media={c.image} />
          <h3>
            <A href={c.href}>{c.title}</A>
          </h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

const Figures: React.FC<{ items: Media[] }> = ({ items }) => (
  <div className="figures" data-count={items.length}>
    {items.map((m) => (
      <figure key={m.id}>
        <Picture media={m} />
        <figcaption>{m.caption}</figcaption>
      </figure>
    ))}
  </div>
)

export const Photos: React.FC<SectionProps & { items: Media[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Figures items={items} />
  </Section>
)

/** Photos under one heading for each floor. */
export const Gallery: React.FC<{ groups: { id: string; title: string; items: Media[] }[]; source?: string }> = ({ groups, source }) => (
  <Section>
    {groups.map((g) => (
      <section className="floor-photos" id={g.id} key={g.id}>
        <h2>{g.title}</h2>
        <Figures items={g.items} />
      </section>
    ))}
    {source && (<Source><Md>{source}</Md></Source>)}
  </Section>
)

type Step = { date: string; title: string; text: string[] }

export const Timeline: React.FC<{ items: Step[]; image: Media; source?: string }> = ({ items, image, source }) => (
  <Section>
    <div className="history">
      <ol className="timeline">
        {items.map((s) => (
          <li key={s.title}>
            <p className="when">{s.date}</p>
            <div className="stack">
              <h2>{s.title}</h2>
              <Paragraphs text={s.text} />
            </div>
          </li>
        ))}
      </ol>
      <figure>
        <Picture media={image} />
        <figcaption>{image.caption}</figcaption>
      </figure>
    </div>
    {source && (<Source><Md>{source}</Md></Source>)}
  </Section>
)
