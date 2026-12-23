import React from 'react'
import { A, Md } from '@/components/Md'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Items<T> = SectionProps & { items: T[] }

export const List: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points prose-width">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** The questions a visitor may recognise, in large type. */
export const Questions: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="questions">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

export const Services: React.FC<Items<{ label: string; href: string; text: string }>> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className="services">
      {items.map((i) => (
        <li key={i.label}>
          <h3>
            <A href={i.href}>{i.label}</A>
          </h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

export const Tags: React.FC<Items<string> & { label: string }> = ({ items, label, ...section }) => (
  <Section {...section}>
    <div>
      <h3>{label}</h3>
      <ul className="tags">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  </Section>
)

/** Names, with the firm's own small picture of the logo where it shows one. */
export const Partners: React.FC<Items<{ name: string; image?: Media }>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map(({ name, image }) => (
        <li key={name}>
          <span>{name}</span>
          {image && <img alt={image.alt} height={image.height} loading="lazy" src={image.url} width={image.width} />}
        </li>
      ))}
    </ul>
  </Section>
)
