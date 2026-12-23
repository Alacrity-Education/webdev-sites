import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="bullets">
    {items.map((x) => (
      <li key={x}>
        <Md>{x}</Md>
      </li>
    ))}
  </ul>
)

/** A heading on the left, text and a list on the right. */
export const Text: React.FC<
  SectionProps & { body?: string[]; list?: string[]; after?: string[]; actions?: Action[] }
> = ({ body, list, after, actions, title, ...section }) => (
  <Section {...section}>
    <div className="about">
      {title && <h2>{title}</h2>}
      <div className="stack">
        <Paragraphs text={body} />
        {list && <Bullets items={list} />}
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Short lists side by side, each with its own heading. */
export const Columns: React.FC<SectionProps & { columns: { title: string; list: string[] }[] }> = ({
  columns,
  ...section
}) => (
  <Section {...section}>
    <div className="columns" style={{ '--n': Math.min(columns.length, 4) } as React.CSSProperties}>
      {columns.map((c) => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul>
            {c.list.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Titles on the left, text on the right, a line between them. */
export const Rows: React.FC<SectionProps & { items: { title: string; text: string[] }[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{i.title}</h3>
          <div className="stack">
            <Paragraphs text={i.text} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

/** A list of plans beside the map that shows where they are. */
export const PlanList: React.FC<
  SectionProps & {
    listTitle: string
    list: string[]
    map: Media
    detailsTitle?: string
    details?: { title: string; figure?: string; text: string[] }[]
    after?: string
  }
> = ({ listTitle, list, map, detailsTitle, details, after, ...section }) => (
  <Section {...section}>
    <div className="plan-list">
      <div>
        <h3>{listTitle}</h3>
        <ul className={`ruled${list.length > 12 ? ' ruled-two' : ''}`}>
          {list.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        {details && (
          <>
            <h3 className="details-title">{detailsTitle}</h3>
            {details.map((d) => (
              <div className="detail stack" key={d.title}>
                <h4>
                  {d.title}
                  {d.figure && <span>{d.figure}</span>}
                </h4>
                <Paragraphs text={d.text} />
              </div>
            ))}
          </>
        )}
        {after && (
          <p className="after">
            <Md>{after}</Md>
          </p>
        )}
      </div>
      <Gallery items={[map]} layout="single" />
    </div>
  </Section>
)
