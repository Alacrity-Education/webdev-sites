import Link from 'next/link'
import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Cards } from '@/components/Cards'
import { getProjects, pickProjects } from '@/data/site'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** First screen: the office's own formula on its navy, beside one large drawing. */
export const Opening: React.FC<{
  terms: string[]
  result: string
  lead: string
  image: Media
  caption: string
  actions: Action[]
}> = ({ terms, result, lead, image, caption, actions }) => (
  <section className="opening">
    <div className="wrap">
      <div className="opening-text">
        <h1>
          {terms.map((t, i) => (
            <React.Fragment key={t}>
              <span>
                {i > 0 && <i>+ </i>}
                {t}
              </span>{' '}
            </React.Fragment>
          ))}
          <span>
            <i>= </i>
            {result}
          </span>
        </h1>
        <p className="lead">
          <Md>{lead}</Md>
        </p>
        <Buttons actions={actions} />
      </div>
      <figure className="opening-picture">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={image.alt}
          fetchPriority="high"
          height={image.height}
          src={image.url}
          width={image.width}
        />
        <figcaption>
          <Md>{caption}</Md>
        </figcaption>
      </figure>
    </div>
  </section>
)

/** What the office offers, and the phases of a project along the arrow of the logo. */
export const Services: React.FC<
  SectionProps & {
    items: { title: string; text: string; href: string }[]
    phasesTitle: string
    phases: string[]
  }
> = ({ items, phasesTitle, phases, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i.title}>
          <h3>
            <Link href={i.href}>{i.title}</Link>
          </h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
    <h3>{phasesTitle}</h3>
    <ol className="phases">
      {phases.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ol>
  </Section>
)

/** Chosen projects, by id. */
export async function Selected({
  ids,
  actions,
  ...section
}: SectionProps & { ids: number[]; actions?: Action[] }) {
  return (
    <Section {...section}>
      <Cards projects={pickProjects(await getProjects(), ids)} />
      <Buttons actions={actions} />
    </Section>
  )
}

/** The three kinds of plan with how many of each, beside a map. */
export const Plans: React.FC<
  SectionProps & {
    items: { count: string; label: string; text: string; href: string }[]
    image: Media
    caption: string
  }
> = ({ items, image, caption, ...section }) => (
  <Section {...section}>
    <div className="plans">
      <ul>
        {items.map((i) => (
          <li key={i.href}>
            <strong>{i.count}</strong>
            <div>
              <h3>
                <Link href={i.href}>{i.label}</Link>
              </h3>
              <p>{i.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={image.alt}
          height={image.height}
          loading="lazy"
          src={image.url}
          width={image.width}
        />
        <figcaption>{caption}</figcaption>
      </figure>
    </div>
  </Section>
)
