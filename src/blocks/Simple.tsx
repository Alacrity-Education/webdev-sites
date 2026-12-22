import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[]; source?: string }> = ({ items, source, ...section }) => (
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
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </Section>
)

export const List: React.FC<SectionProps & { items: string[]; source?: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </Section>
)

export const Placeholder: React.FC<{ text: string; tone?: SectionProps['tone'] }> = ({ text, tone }) => (
  <Section tone={tone}>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
