import React from 'react'
import { joined } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Media } from '@/types'
import { Body, Section, type SectionProps } from './Section'

type Person = { name: string; role: string; quote: string; image?: Media; missing?: string }

const Quote: React.FC<Person> = ({ name, role, quote }) => (
  <>
    <blockquote>
      <p>{joined(`„${quote}”`)}</p>
    </blockquote>
    <figcaption>
      <strong>{name}</strong>
      <span>{role}</span>
    </figcaption>
  </>
)

/** The founders' words beside a photo. */
export const Portrait: React.FC<
  SectionProps & { image: Media; caption: string; items: Person[] }
> = ({ image, caption, items, title, actions, ...section }) => (
  <Section {...section}>
    <div className="portrait">
      <figure>
        <Photo image={image} sizes="(min-width: 56rem) 26rem, 90vw" />
        <figcaption>{caption}</figcaption>
      </figure>
      <Body actions={actions} title={title}>
        {items.map((i) => (
          <figure className="said" key={i.name}>
            <Quote {...i} />
          </figure>
        ))}
      </Body>
    </div>
  </Section>
)

/** `large`: with a photo, or a marked empty place for it. */
export const People: React.FC<SectionProps & { large?: boolean; items: Person[] }> = ({
  large,
  items,
  ...section
}) => (
  <Section {...section}>
    <ul className={large ? 'people large' : 'people'}>
      {items.map((p) => (
        <li key={p.name}>
          {p.image && <Photo image={p.image} sizes="16rem" />}
          {p.missing && (
            <p className="empty">
              <strong>De completat:</strong> {p.missing}
            </p>
          )}
          <div>
            <h3>{p.name}</h3>
            <p className="role">{p.role}</p>
            <p>{joined(`„${p.quote}”`)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Clients' words, as the firm publishes them. */
export const Quotes: React.FC<SectionProps & { items: Person[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="quotes">
      {items.map((i) => (
        <figure className="said" key={i.name}>
          <Quote {...i} />
        </figure>
      ))}
    </div>
  </Section>
)
