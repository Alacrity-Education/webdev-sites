import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const LogoRow: React.FC<{ items: Media[] }> = ({ items }) => (
  <ul className="logos">
    {items.map((m) => (
      <li key={m.id}>
        <Picture media={m} />
      </li>
    ))}
  </ul>
)

export const Logos: React.FC<SectionProps & { items: Media[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <LogoRow items={items} />
    <Buttons actions={actions} />
  </Section>
)

/** Brands with the company's own text about each, then the brands it only shows as logos. */
export const Brands: React.FC<
  SectionProps & { items: { logo: Media; title: string; text: string }[]; moreTitle: string; more: Media[] }
> = ({ items, moreTitle, more, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((b) => (
        <li key={b.title}>
          <div className="brand-logo">
            <Picture media={{ ...b.logo, alt: '' }} />
          </div>
          <div>
            <h3>{joined(b.title)}</h3>
            <p>
              <Md>{b.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
    <h3>{moreTitle}</h3>
    <LogoRow items={more} />
  </Section>
)
