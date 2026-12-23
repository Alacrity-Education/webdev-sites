import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Destinations as Data, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the company did, by year or date: films, concerts, matches. `images` stand beside the list, at their own size. */
export const Timeline: React.FC<SectionProps & { items: { when: string; what: string[] }[]; images?: Media[]; actions?: Action[] }> = ({ items, images, actions, ...section }) => (
  <Section {...section}>
    <div className={images && 'with-photos'}>
      <div>
        <dl className="facts timeline">
          {items.map((i) => (
            <div key={i.when + i.what[0]}>
              <dt>{i.when}</dt>
              {i.what.map((w) => (
                <dd key={w}>
                  <Md>{w}</Md>
                </dd>
              ))}
            </div>
          ))}
        </dl>
        {actions && (
          <div className="after">
            <Buttons actions={actions} />
          </div>
        )}
      </div>
      {images && (
        <ul className="gallery gallery-two">
          {images.map((m) => (
            <li key={m.id}>
              <Picture media={m} />
            </li>
          ))}
        </ul>
      )}
    </div>
  </Section>
)

export const News: React.FC<SectionProps & { items: { date: string; title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="news">
      {items.map((n) => (
        <li key={n.date}>
          <p className="date">{n.date}</p>
          <div>
            <h2>{joined(n.title)}</h2>
            <p>
              <Md>{n.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)

/** Hospitals abroad, by country, from globals/destinations.json. */
export const Destinations: React.FC<SectionProps & { image?: Media; after?: string; actions?: Action[] }> = async ({ image, after, actions, id, title, text, tone }) => {
  const { countries } = await getGlobal<Data>('destinations')
  const list = (
    <dl className="facts">
      {countries.map((c) => (
        <div key={c.name}>
          <dt>{c.name}</dt>
          {c.hospitals.map((h) => (
            <dd key={h.name}>
              <strong>{h.city}</strong>, {joined(h.name)}
            </dd>
          ))}
        </div>
      ))}
    </dl>
  )
  const end = (
    <>
      {after && <p className="after">{joined(after)}</p>}
      {actions && (
        <div className="after">
          <Buttons actions={actions} />
        </div>
      )}
    </>
  )
  if (!image)
    return (
      <Section id={id} text={text} title={title} tone={tone}>
        {list}
        {end}
      </Section>
    )
  return (
    <Section id={id} tone={tone}>
      <div className="split split-photo">
        <Picture className="photo" media={image} sizes="(max-width: 56rem) 92vw, 35rem" />
        <div>
          <div className="section-head stack">
            <h2>{title}</h2>
            {text?.map((p) => <p key={p}>{joined(p)}</p>)}
          </div>
          {list}
          {end}
        </div>
      </div>
    </Section>
  )
}
