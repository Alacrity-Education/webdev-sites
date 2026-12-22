import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

type Common = SectionProps & { actions?: Action[]; source?: string }

const End: React.FC<{ actions?: Action[]; source?: string }> = ({ actions, source }) => (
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

/** Short names in columns, for example the services. */
export const List: React.FC<Common & { items: string[] }> = ({ items, actions, source, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    <End actions={actions} source={source} />
  </Section>
)

type Group = { id?: string; title: string; text?: string; items?: string[]; action?: Action }

/** Short lists side by side. */
export const Groups: React.FC<Common & { groups: Group[] }> = ({ groups, actions, source, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="list-groups" data-count={groups.length}>
        {groups.map((g) => (
          <div className="list-group" id={g.id} key={g.title}>
            <H>{g.title}</H>
            {g.text && (
              <p>
                <Md>{g.text}</Md>
              </p>
            )}
            {g.items && (
              <ul className="dots">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
            {g.action && <Buttons actions={[g.action]} outlined />}
          </div>
        ))}
      </div>
      <End actions={actions} source={source} />
    </Section>
  )
}

export const Facts: React.FC<Common & { items: { label: string; text: string }[] }> = ({ items, actions, source, ...section }) => (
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
    <End actions={actions} source={source} />
  </Section>
)

export const Placeholder: React.FC<SectionProps & { missing: string }> = ({ missing, ...section }) => (
  <Section {...section}>
    <Missing>
      <Md>{missing}</Md>
    </Missing>
  </Section>
)
