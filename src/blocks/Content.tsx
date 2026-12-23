import Link from 'next/link'
import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getClinic } from '@/data/site'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

const Items: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>{actions && <Buttons actions={actions} />}</Section>
)

export const List: React.FC<SectionProps & { items: string[]; missing?: string }> = ({ items, missing, ...section }) => (
  <Section {...section}>
    <Items items={items} />
    {missing && <Missing>{missing}</Missing>}
  </Section>
)

/** The medical services, the same list wherever it stands (content/globals/clinic.json). */
export const Services: React.FC<SectionProps & { action?: Action }> = async ({ action, ...section }) => (
  <Section {...section}>
    <Items items={(await getClinic()).services} />
    {action && <Buttons actions={[action]} />}
  </Section>
)

export const Cards: React.FC<SectionProps & { items: { title: string; text: string; href: string; photo: Media }[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((i) => (
          <li className="card" key={i.href}>
            <div className="frame">
              <Photo photo={i.photo} />
            </div>
            <H>
              <Link href={i.href}>{i.title}</Link>
            </H>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export const Split: React.FC<SectionProps & { photo: Media; actions?: Action[] }> = ({ id, title, text, tone, photo, actions }) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="frame">
        <Photo photo={photo} />
      </div>
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} outlined />
      </div>
    </div>
  </Section>
)

/** Articles that stay on the clinic's website, with the small photo each has there. */
export const Tips: React.FC<SectionProps & { items: { title: string; author?: string; href: string; photo: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="tips">
      {items.map((i) => (
        <li key={i.href}>
          <span className="tip-photo">
            <Photo photo={i.photo} />
          </span>
          <div>
            <h3>
              <A href={i.href}>{i.title}</A>
            </h3>
            {i.author && <p>{i.author}</p>}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Rows of whole photos, each as wide as its shape asks for. */
export const Gallery: React.FC<SectionProps & { photos: Media[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {photos.map((p) => (
        <li key={p.id} style={{ '--r': p.width / p.height } as React.CSSProperties}>
          <Photo photo={p} />
        </li>
      ))}
    </ul>
  </Section>
)

type Person = { name: string; role: string; photo?: Media }
export const Team: React.FC<SectionProps & { groups: { title: string; people: Person[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="team-group" key={g.title}>
        <h2>{g.title}</h2>
        <ul className="team">
          {g.people.map((p) => (
            <li key={p.name}>
              {p.photo && (
                <span className="portrait">
                  <Photo photo={p.photo} />
                </span>
              )}
              <div>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
