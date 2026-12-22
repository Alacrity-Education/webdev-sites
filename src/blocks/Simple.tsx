import React from 'react'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

const More: React.FC<{ link?: Action }> = ({ link }) =>
  link ? (
    <p>
      <a className="more" href={link.href}>
        {link.label}
      </a>
    </p>
  ) : null

/** The product ranges, each a photo with its sizes, leading to its part of the products page. */
export const Ranges = ({ title, items }: { title: string; items: { title: string; text: string; image: Media; link: Action }[] }) => (
  <section className="band">
    <div className="wrap">
      <h2>{title}</h2>
      <ul className="ranges">
        {items.map((r) => (
          <li key={r.title}>
            <Picture media={r.image} />
            <h3>{r.title}</h3>
            <p>{r.text}</p>
            <More link={r.link} />
          </li>
        ))}
      </ul>
    </div>
  </section>
)

type SplitProps = {
  title: string
  paragraphs?: string[]
  lists?: { title?: string; items: string[] }[]
  image: Media
  caption?: string
  link?: Action
  flip?: boolean
  tint?: boolean
}

export const Split = ({ title, paragraphs = [], lists = [], image, caption, link, flip, tint }: SplitProps) => (
  <section className={tint ? 'band tint' : 'band'}>
    <div className={flip ? 'wrap split flip' : 'wrap split'}>
      <div>
        <h2>{title}</h2>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {lists.map((l) => (
          <React.Fragment key={l.items[0]}>
            {l.title && <h3>{l.title}</h3>}
            <ul className={l.items.length > 6 ? 'ticks two' : 'ticks'}>
              {l.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </React.Fragment>
        ))}
        <More link={link} />
      </div>
      <figure>
        <Picture media={image} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  </section>
)

export const Works = ({ title, text, items, note, link }: { title?: string; text?: string; items: { name: string; town: string }[]; note?: string; link?: Action }) => (
  <section className="band">
    <div className={title ? 'wrap works' : 'wrap works works-page'}>
      {title && (
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <More link={link} />
        </div>
      )}
      <div>
        <ul>
          {items.map((w) => (
            <li key={w.name}>
              <strong>{w.name}</strong> <span>{w.town}</span>
            </li>
          ))}
        </ul>
        {note && <p className="note">{note}</p>}
      </div>
    </div>
  </section>
)

export const Photos = ({ title, note, images, tint }: { title: string; note?: string; images: Media[]; tint?: boolean }) => (
  <section className={tint ? 'band tint' : 'band'}>
    <div className="wrap">
      <h2>{title}</h2>
      {note && <p className="note">{note}</p>}
      <ul className="photos">
        {images.map((m) => (
          <li key={m.id}>
            <Picture media={m} />
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const Timeline = ({ image, caption, items }: { image: Media; caption: string; items: { when: string; text: string }[] }) => (
  <section className="band">
    <div className="wrap timeline">
      <figure>
        <Picture media={image} priority />
        <figcaption>{caption}</figcaption>
      </figure>
      <ol>
        {items.map((i) => (
          <li key={i.when}>
            <h2>{i.when}</h2>
            <p>{i.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

/** What the company still has to supply. Marked so that nobody reads it as fact. */
export const Missing = ({ title, items }: { title: string; items: string[] }) => (
  <section className="band">
    <div className="wrap">
      <div className="missing">
        <h2>{title}</h2>
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
