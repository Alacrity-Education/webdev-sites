import React from 'react'
import { A, Buttons, Md, Paragraphs, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Fact = { label: string; text: string }

export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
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
  </Section>
)

/** The way from the eye test to the finished glasses, numbered inside the ring of the logo. */
export const Steps: React.FC<SectionProps & { items: (Fact & { href?: string; link?: string })[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i, n) => (
        <li key={i.label}>
          <span aria-hidden="true" className="ring">
            {n + 1}
          </span>
          <div className="stack">
            <h3>{i.label}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
            {i.href && (
              <p>
                <A href={i.href}>{i.link}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  </Section>
)

/** Photo tiles, each a link; `help` is a last tile without a photo. */
export const Tiles: React.FC<SectionProps & { items: { title: string; href: string; photo: Photo }[]; help?: Action & { text: string } }> = ({ items, help, ...section }) => (
  <Section {...section}>
    <ul className="tiles">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>
            <Picture alt="" photo={i.photo} sizes="(min-width: 60rem) 19rem, 46vw" />
            <span>{i.title}</span>
          </A>
        </li>
      ))}
      {help && (
        <li className="tile-help">
          <A href={help.href}>
            <strong>{help.text}</strong>
            <span>{help.label}</span>
          </A>
        </li>
      )}
    </ul>
  </Section>
)

type Article = { id: string; title: string; /** For the list at the top. */ short?: string; photo?: Photo; tall?: boolean; text: string[]; actions?: Action[] }

/** One row per product or service: photo and text. */
export const Articles: React.FC<{ items: Article[]; jump?: string }> = ({ items, jump }) => (
  <div className="wrap articles">
    {jump && (
      <nav aria-label={jump} className="jump">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{i.short ?? i.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    )}
    {items.map((i) => (
      <section className="article" id={i.id} key={i.id}>
        {i.photo && <Picture className={i.tall ? 'tall' : undefined} photo={i.photo} sizes="(min-width: 52rem) 26rem, 92vw" />}
        <div className="stack">
          <h2>{joined(i.title)}</h2>
          <Paragraphs text={i.text} />
          <Buttons actions={i.actions} outlined />
        </div>
      </section>
    ))}
  </div>
)

/** Text beside a photo. */
export const Split: React.FC<SectionProps & { photo: Photo }> = ({ photo, title, text, actions, tone, id }) => (
  <Section id={id} tone={tone}>
    <div className="split middle">
      <Picture photo={photo} sizes="(min-width: 56rem) 36rem, 92vw" />
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} outlined />
      </div>
    </div>
  </Section>
)

/** The makers' own logos, or plain names. */
export const Brands: React.FC<SectionProps & { logos?: Photo[]; names?: string[]; note?: string }> = ({ logos, names, note, ...section }) => (
  <Section {...section}>
    {logos && (
      <ul className="logos">
        {logos.map((l) => (
          <li key={l.id}>
            <Picture photo={l} sizes="12rem" />
          </li>
        ))}
      </ul>
    )}
    {names && (
      <ul className="names">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    )}
    {note && (
      <p className="after">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
