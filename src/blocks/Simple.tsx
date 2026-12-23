import Link from 'next/link'
import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Photos } from '@/components/Photos'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Kinds of fittings, each leading to its photos on the shop page. */
export const Shelves: React.FC<SectionProps & { items: { label: string; href: string; image: Media }[]; more: Action }> = ({ items, more, ...section }) => (
  <Section {...section}>
    <ul className="shelves">
      {items.map((i) => (
        <li key={i.label}>
          <Picture media={{ ...i.image, alt: '' }} />
          <Link href={i.href}>{i.label}</Link>
        </li>
      ))}
    </ul>
    <p className="more">
      <A href={more.href}>{more.label}</A>
    </p>
  </Section>
)

/** The order of the work, drawn as a chain of dimensions like the ones in the company's sketches. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[]; image?: Media; actions?: Action[] }> = ({ items, image, actions, ...section }) => (
  <Section {...section}>
    {image && <Picture className="sketch" media={image} />}
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)

export const Quotes: React.FC<SectionProps & { items: { text: string; author: string }[]; source: string }> = ({ items, source, ...section }) => (
  <Section {...section}>
    <div className="quotes">
      {items.map((q) => (
        <figure key={q.author}>
          <blockquote>„{joined(q.text)}”</blockquote>
          <figcaption>{q.author}</figcaption>
        </figure>
      ))}
    </div>
    <p className="source">
      <Md>{source}</Md>
    </p>
  </Section>
)

/** The company publishes its partners' logos as one picture, 1098 × 233 px. Each cell shows one part of it. */
const STRIP = { url: 'https://soradiprod.ro/_images/firme.png', w: 1098, h: 233 }
const BRANDS: [name: string, x: number, y: number, w: number, h: number][] = [
  ['FGV', 51, 65, 108, 63],
  ['Häfele', 212, 73, 214, 56],
  ['Grass', 479, 73, 301, 56],
  ['Hettich', 834, 0, 213, 128],
  ['Blum', 50, 156, 199, 56],
  ['AGT', 313, 156, 206, 54],
  ['Giplast Balkans', 585, 156, 239, 54],
  ['cebi', 890, 156, 158, 54],
]
export const Brands: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <ul className="brands">
      {BRANDS.map(([name, x, y, w, h]) => (
        <li key={name}>
          <span className="brand-cut" data-name={name} style={{ width: `${(w / 310) * 100}%`, aspectRatio: `${w} / ${h}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={name}
              height={STRIP.h}
              loading="lazy"
              src={STRIP.url}
              style={{ width: `${(STRIP.w / w) * 100}%`, left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
              width={STRIP.w}
            />
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

export const Gallery: React.FC<SectionProps & { groups: { id: string; title?: string; images: Media[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="gallery" id={g.id} key={g.id}>
        {g.title && <h3>{g.title}</h3>}
        <Photos images={g.images} landscape={!g.title} />
      </div>
    ))}
  </Section>
)

/** Something the company still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <p className="placeholder">
      <strong>De completat de firmă:</strong> {text}
    </p>
  </Section>
)
