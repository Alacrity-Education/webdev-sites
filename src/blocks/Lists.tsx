import React from 'react'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { label: string; text: string }

export const Steps: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="steps">
      {items.map((i) => (
        <li key={i.label}>
          <h3>{i.label}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The same kind of items in one column, beside a photo. */
export const Split: React.FC<SectionProps & { image: Media; items: Item[] }> = ({
  image,
  items,
  ...section
}) => (
  <Section {...section}>
    <div className="split">
      <ul className="stacked">
        {items.map((i) => (
          <li key={i.label}>
            <h2>{i.label}</h2>
            <p>
              <Md>{i.text}</Md>
            </p>
          </li>
        ))}
      </ul>
      <Photo image={image} sizes="500px" />
    </div>
  </Section>
)

export const Services: React.FC<SectionProps & { items: (Item & { href: string })[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i.label}>
          <h3>
            <A href={i.href}>{i.label}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** One row each, the name on the left and the text beside it: services in full, questions and answers. */
export const Details: React.FC<
  SectionProps & { items: { id: string; label: string; text: string[] }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="details">
      {items.map((i) => (
        <section id={i.id} key={i.id}>
          <h2>{i.label}</h2>
          <div className="stack">
            <Paragraphs text={i.text} />
          </div>
        </section>
      ))}
    </div>
  </Section>
)
