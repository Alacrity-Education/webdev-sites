import React from 'react'
import { A, Buttons, Md, joined } from '@/components/Md'
import { getEvents } from '@/data/site'
import type { Action, Doc, Event } from '@/types'
import { formatDate } from '@/utilities/dates'
import { Missing, Section, type SectionProps, Source } from './Section'

const Docs: React.FC<{ docs?: Doc[] }> = ({ docs }) =>
  docs ? (
    <ul className="docs">
      {docs.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{d.label}</A> <span className="note">{[d.type, d.size].filter(Boolean).join(', ')}</span>
        </li>
      ))}
    </ul>
  ) : null

/** The company's announcements with full dates and links to its own documents, by year. */
export const Events: React.FC<SectionProps & { project?: Event['project']; limit?: number; actions?: Action[]; source?: string; missing?: string }> = async ({ project, limit, actions, source, missing, ...section }) => {
  const events = (await getEvents()).filter((e) => !project || e.project === project).slice(0, limit)
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className="events">
        {events.map((e) => (
          <li id={limit ? undefined : e.id} key={e.id}>
            <time dateTime={e.date}>{formatDate(e.date)}</time>
            <div>
              <H>{joined(e.title)}</H>
              <p>
                <Md>{e.text}</Md>
              </p>
              <Docs docs={e.docs} />
            </div>
          </li>
        ))}
      </ol>
      {source && (
        <Source>
          <Md>{source}</Md>
        </Source>
      )}
      {missing && (
        <div className="after">
          <Missing>
            <Md>{missing}</Md>
          </Missing>
        </div>
      )}
      {actions && (
        <div className="after">
          <Buttons actions={actions} outlined />
        </div>
      )}
    </Section>
  )
}

/** Rows that start with a date or a period written as text. */
export const Dated: React.FC<SectionProps & { items: { when: string; title: string; text: string }[]; source?: string }> = ({ items, source, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className="events">
        {items.map((i) => (
          <li key={i.when + i.title}>
            <span className="when">{joined(i.when)}</span>
            <div>
              <H>{joined(i.title)}</H>
              <p>
                <Md>{i.text}</Md>
              </p>
            </div>
          </li>
        ))}
      </ol>
      {source && (
        <Source>
          <Md>{source}</Md>
        </Source>
      )}
    </Section>
  )
}
