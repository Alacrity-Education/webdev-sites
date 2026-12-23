import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getPeople } from '@/data/site'
import type { Action, Media } from '@/types'
import { hoursOf } from '@/utilities/hours'
import { Missing, Section, type SectionProps } from './Section'

type Fact = { label: string; text: string }

export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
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
)

type SplitProps = SectionProps & { image?: Media; people?: string[]; facts?: Fact[]; after?: string; actions?: Action[]; missing?: string }

/** Text, and beside it a photo at its own size. */
export const Split = async ({ image, people, facts, after, actions, missing, title, text, ...section }: SplitProps) => {
  const staff = await getPeople(people)
  return (
    <Section {...section}>
      <div className={image ? 'split' : undefined}>
        <div className="stack">
          {title && <h2>{title}</h2>}
          <Paragraphs text={text} />
          {staff.length > 0 && <FactList items={staff.map((p) => ({ label: p.name, text: p.role }))} />}
          {facts && <FactList items={facts} />}
          {after && <p>{after}</p>}
          <Buttons actions={actions} outlined />
          {missing && <Missing>{missing}</Missing>}
        </div>
        {image && <Picture className="photo" media={image} />}
      </div>
    </Section>
  )
}

type GalleryProps = SectionProps & { items: { image: Media; caption: string }[]; after?: string; actions?: Action[] }

export const Gallery: React.FC<GalleryProps> = ({ items, after, actions, ...section }) => (
  <Section {...section}>
    <ul className="gallery" data-count={items.length}>
      {items.map((i) => (
        <li key={i.caption}>
          <figure>
            <Picture media={i.image} />
            <figcaption>{i.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    {after && <p className="after">{after}</p>}
    {actions && (
      <div className="after">
        <Buttons actions={actions} outlined />
      </div>
    )}
  </Section>
)

type QuoteProps = SectionProps & { image: Media; quote: string; source: string; name: string; role: string; actions?: Action[] }

/** The motto on the clinic's own banner, beside its director. */
export const Quote: React.FC<QuoteProps> = ({ image, quote, source, name, role, actions, ...section }) => (
  <Section {...section}>
    <div className="director">
      <Picture className="photo" media={image} />
      <div className="stack">
        <blockquote>
          <p>„{quote}”</p>
          <footer>{source}</footer>
        </blockquote>
        <div>
          <h2>{name}</h2>
          <p>{role}</p>
        </div>
        <Buttons actions={actions} outlined />
      </div>
    </div>
  </Section>
)

/** Hours of a person, on their own line. */
export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export const hoursText = (p: Parameters<typeof hoursOf>[0]) => capital(hoursOf(p))
