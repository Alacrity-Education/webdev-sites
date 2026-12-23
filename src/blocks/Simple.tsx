import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

export type Common = SectionProps & { actions?: Action[]; source?: string }

export const End: React.FC<{ actions?: Action[]; source?: string }> = ({ actions, source }) => (
  <>
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
    {actions && (
      <div className="after">
        <Buttons actions={actions} outlined />
      </div>
    )}
  </>
)

export const Text: React.FC<Common> = ({ actions, source, ...section }) => (
  <Section {...section}>
    <End actions={actions} source={source} />
  </Section>
)

type Group = { id?: string; title: string; text?: string; items: string[]; action?: Action }

/** Two to four short lists side by side. */
export const Groups: React.FC<Common & { groups: Group[] }> = ({ groups, actions, source, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="list-groups" data-count={groups.length}>
        {groups.map((g) => (
          <div className="list-group" id={g.id} key={g.title}>
            <H>{g.title}</H>
            {g.text && <p>{g.text}</p>}
            <ul className="dots">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            {g.action && <Buttons actions={[g.action]} outlined />}
          </div>
        ))}
      </div>
      <End actions={actions} source={source} />
    </Section>
  )
}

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

export const Facts: React.FC<Common & { items: Fact[] }> = ({ items, actions, source, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
    <End actions={actions} source={source} />
  </Section>
)

/** Names with their role below. */
export const People: React.FC<Common & { items: (Fact & { list?: string[] })[] }> = ({ items, actions, source, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((i) => (
        <li key={i.label}>
          <strong>{i.label}</strong>
          {i.text}
          {i.list?.map((t) => (
            <span className="line" key={t}>
              {t}
            </span>
          ))}
        </li>
      ))}
    </ul>
    <End actions={actions} source={source} />
  </Section>
)

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
