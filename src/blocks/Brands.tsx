import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Brand = { id: string; name: string; what: string; logo: Media; text?: string[]; actions?: Action[] }

/** Suppliers. `short` is the row of the home page: logo and one line. Otherwise each has its text. */
export const Brands: React.FC<SectionProps & { short?: boolean; items: Brand[]; actions?: Action[] }> = ({ short, items, actions, ...head }) => (
  <Section {...head}>
    <ul className={short ? 'brands brands-short' : 'brands'}>
      {items.map((b) => (
        <li id={short ? undefined : b.id} key={b.id}>
          <div className="brand-logo">
            <Picture media={b.logo} />
          </div>
          {short ? (
            <p>
              <Md>{`[**${b.name}**](/furnizori#${b.id})`.replace(/\*\*/g, '')}</Md>
              <span>{joined(b.what)}</span>
            </p>
          ) : (
            <div>
              <h2>{b.name}</h2>
              <p className="what">{joined(b.what)}</p>
              <Paragraphs text={b.text} />
              <Buttons actions={b.actions} />
            </div>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
