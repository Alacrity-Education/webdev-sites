import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { End, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { quote?: boolean }> = ({ quote, text, ...section }) =>
  quote ? (
    <Section {...section}>
      <blockquote>
        <Paragraphs text={text} />
      </blockquote>
    </Section>
  ) : (
    <Section text={text} {...section} />
  )

export const Placeholder: React.FC<{ text: string; id?: string; title?: string }> = ({ text, ...section }) => <Section {...section} missing={text} />

type Service = { title: string; text: string; image: Media; href: string; label: string }

/** What people call for: photo, name, one sentence, one link. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.title}>
          <Picture media={s.image} sizes="(min-width: 62rem) 26rem, (min-width: 36rem) 14rem, 100vw" />
          <div>
            <h3>{s.title}</h3>
            <p>
              <Md>{s.text}</Md>
            </p>
            <p className="more">
              <A href={s.href}>{s.label}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

const RATES = [
  { code: 'A1', name: 'Ambulanță cu targă', price: '3,5' },
  { code: 'A2', name: 'Ambulanță pentru transport pacienți', price: '2,5' },
]

/** The two published prices per kilometre (August 2022). */
export const Rates: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <ul className="rates">
      {RATES.map((r) => (
        <li key={r.code}>
          <span className="rate-name">
            <strong>{r.code}</strong> {r.name}
          </span>
          <span className="rate-price">
            {r.price} <small>RON/km</small>
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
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
  </Section>
)

/** A photo beside a title and a few paragraphs. */
export const Feature: React.FC<SectionProps & { image: Media }> = ({ image, title, text, tone, id, ...end }) => (
  <Section id={id} tone={tone}>
    <div className="feature">
      <Picture media={image} sizes="(min-width: 56rem) 40rem, 100vw" />
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <End {...end} />
      </div>
    </div>
  </Section>
)

export const Gallery: React.FC<SectionProps & { items: Media[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="figures">
      {items.map((m) => (
        <figure key={m.id}>
          <Picture media={m} sizes="(min-width: 62rem) 26rem, (min-width: 36rem) 50vw, 100vw" />
          <figcaption>{m.caption}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)
