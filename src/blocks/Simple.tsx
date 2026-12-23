import Link from 'next/link'
import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="bullets">
    {items.map((i) => (
      <li key={i}>{joined(i)}</li>
    ))}
  </ul>
)

export const Points: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The services on the home page: each line leads to its part of the services page. */
export const ServiceIndex: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="service-index">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <Link href={i.href}>{i.title}</Link>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The services page: the title stays beside its list. */
export const Services: React.FC<{ items: { id: string; title: string; list: string[]; link?: Action }[] }> = ({ items }) => (
  <div className="wrap last">
    <nav aria-label="Servicii" className="index">
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`}>{i.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    {items.map((i) => (
      <section className="service" id={i.id} key={i.id}>
        <h2>{i.title}</h2>
        <div>
          <Bullets items={i.list} />
          {i.link && (
            <p className="more">
              <Link href={i.link.href}>{i.link.label}</Link>
            </p>
          )}
        </div>
      </section>
    ))}
  </div>
)

export const PhotoText: React.FC<{ title: string; body: string[]; image: Media; caption?: string; actions?: Action[] }> = ({ title, body, image, caption, actions }) => (
  <Section>
    <div className="photo-text">
      <figure>
        <Picture media={image} />
        {caption && <figcaption className="caption">{caption}</figcaption>}
      </figure>
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={body} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

type Person = { name: string; photo: Media; roles: string[]; items: string[] }
export const Team: React.FC<SectionProps & { people: Person[]; note?: string }> = ({ people, note, ...section }) => (
  <Section {...section}>
    <div className="team">
      {people.map((p) => (
        <article key={p.name}>
          <header>
            <Picture media={p.photo} ratio="1" />
            <h3>{p.name}</h3>
          </header>
          <div className="stack">
            {p.roles.map((r) => (
              <p className="role" key={r}>
                {r}
              </p>
            ))}
            <Bullets items={p.items} />
          </div>
        </article>
      ))}
    </div>
    {note && <p className="note">{note}</p>}
  </Section>
)

export const Values: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="text">
      <Bullets items={items} />
    </div>
  </Section>
)

export const Partners: React.FC<SectionProps & { items: { name: string; href?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((i) => (
        <li key={i.name}>{i.href ? <A href={i.href}>{i.name}</A> : i.name}</li>
      ))}
    </ul>
  </Section>
)
