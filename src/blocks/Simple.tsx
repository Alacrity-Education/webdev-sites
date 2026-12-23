import Link from 'next/link'
import React from 'react'
import { Img } from '@/components/Img'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Photos } from '@/components/Photos'
import type { Action, Media } from '@/types'
import { type Head, Section } from './Section'

/** Text beside one or two photos. */
export const Split: React.FC<Head & { list?: string[]; actions?: Action[]; images: Media[] }> = ({ title, text, list, actions, images, pale, id }) => (
  <Section id={id} pale={pale}>
    <div className="split">
      <div className="stack">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <List items={list} />
        <Buttons actions={actions} />
      </div>
      <div className={`split-images split-images-${images.length}`}>
        {images.map((m) => (
          <Img key={m.url} m={m} />
        ))}
      </div>
    </div>
  </Section>
)

const List: React.FC<{ items?: string[]; from?: number }> = ({ items, from }) => {
  const li = items?.map((i) => (
    <li key={i}>
      <span>
        <Md>{i}</Md>
      </span>
    </li>
  ))
  if (!li) return null
  return from ? (
    <ol className="numbers" start={from} style={{ counterReset: `n ${from - 1}` }}>
      {li}
    </ol>
  ) : (
    <ul className="dots">{li}</ul>
  )
}

/** Text in a readable width, beside its heading on wide screens. `from` numbers the list. */
export const Text: React.FC<Head & { list?: string[]; from?: number; after?: string[]; actions?: Action[] }> = ({ title, text, list, from, after, actions, pale, id }) => (
  <Section id={id} pale={pale}>
    <div className={title ? 'titled' : undefined}>
      {title && <h2>{joined(title)}</h2>}
      <div className="prose stack">
        <Paragraphs text={text} />
        <List from={from} items={list} />
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Services: a name, what it covers. */
export const Services: React.FC<Head & { items: { title: string; text?: string; list?: string[]; note?: string }[] }> = ({ items, ...head }) => (
  <Section {...head}>
    <div className="services">
      {items.map((s) => (
        <div key={s.title}>
          <h2>{joined(s.title)}</h2>
          <div className="stack">
            {s.text && (
              <p>
                <Md>{s.text}</Md>
              </p>
            )}
            <List items={s.list} />
            {s.note && <p>{s.note}</p>}
          </div>
        </div>
      ))}
    </div>
  </Section>
)

/** Cards that lead to a part of the catalogue. */
export const Tiles: React.FC<Head & { items: { label: string; text?: string; href: string; image: Media }[] }> = ({ items, ...head }) => (
  <Section {...head}>
    <ul className={`cards cards-${items.length}`}>
      {items.map((t) => (
        <li className="card" key={t.href}>
          <Img m={{ ...t.image, alt: '' }} />
          <h3>
            <Link href={t.href}>{t.label}</Link>
          </h3>
          {t.text && <p>{t.text}</p>}
        </li>
      ))}
    </ul>
  </Section>
)

/** Photos with an optional caption under each. */
export const Gallery: React.FC<Head & { images: { image: Media; caption?: string }[]; shape?: 'tall' }> = ({ images, shape, ...head }) => (
  <Section {...head}>
    <Photos captions className={`photos-${images.length} ${shape ?? ''}`} images={images.map((i) => ({ ...i.image, caption: i.caption }))} />
  </Section>
)

/** Accessories of one kind. Products without a page of their own: the photos open large. */
export const Goods: React.FC<Head & { items: { name: string; images: Media[] }[]; shape?: 'tall' | 'wide'; after?: string }> = ({ items, shape, after, ...head }) => (
  <Section {...head}>
    <Photos captions className={`goods ${shape ?? ''}`} images={items.flatMap((g) => g.images.map((m, i) => ({ ...m, caption: i ? undefined : g.name })))} />
    {after && (
      <p className="goods-note">
        <Md>{after}</Md>
      </p>
    )}
  </Section>
)

/** What the company still has to supply. */
export const Placeholder: React.FC<{ items: string[] }> = ({ items }) => (
  <Section>
    <div className="placeholder">
      <p>
        <strong>De completat de firmă</strong>
      </p>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  </Section>
)
