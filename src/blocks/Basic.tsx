import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { T } from '@/i18n'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Bullets: React.FC<{ items?: string[]; lang: SectionProps['lang'] }> = ({ items, lang }) =>
  items?.length ? (
    <ul className="bullets">
      {items.map((i) => (
        <li key={i}>
          <Md lang={lang}>{i}</Md>
        </li>
      ))}
    </ul>
  ) : null

type Text = { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }
const Body: React.FC<Text & { lang: SectionProps['lang'] }> = ({ text, list, after, actions, lang }) => (
  <>
    <Paragraphs lang={lang} text={text} />
    <Bullets items={list} lang={lang} />
    <Paragraphs lang={lang} text={after} />
    <Buttons actions={actions} lang={lang} />
  </>
)

export const Prose: React.FC<SectionProps & Text> = ({ text, list, after, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Body {...{ text, list, after, actions }} lang={section.lang} />
    </div>
  </Section>
)

/** Several short texts side by side, each with its own heading. */
export const Columns: React.FC<SectionProps & { items: (Text & { title: string })[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns" data-count={items.length}>
      {items.map((i) => (
        <div className="prose" key={i.title}>
          <h3>{joined(i.title)}</h3>
          <Body {...i} lang={section.lang} />
        </div>
      ))}
    </div>
  </Section>
)

export const Split: React.FC<SectionProps & Text & { image: Media; caption?: string; flip?: boolean }> = ({
  lang, title, id, tone, image, caption, flip, ...body
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Body {...body} lang={lang} />
      </div>
      <figure>
        <Picture lang={lang} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)

/** Product groups: photo, name, what they are for. */
export const Cards: React.FC<SectionProps & { items: { title: string; text?: string; list?: string[]; href: string; label: string; image: Media; fit?: 'contain' }[] }> = ({
  items, ...section
}) => (
  <Section {...section}>
    <ul className="cards" data-count={items.length}>
      {items.map((i) => (
        <li className="card" id={i.href.split('/').pop()} key={i.href}>
          <span className={`card-photo${i.fit ? ' contain' : ''}`}>
            <Picture lang={section.lang} media={i.image} />
          </span>
          <h3>{joined(i.title)}</h3>
          {i.text && (
            <p>
              <Md lang={section.lang}>{i.text}</Md>
            </p>
          )}
          <Bullets items={i.list} lang={section.lang} />
          <p className="card-link">
            <A href={i.href}>{i.label}</A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[]; note?: string; actions?: Action[] }> = ({
  items, note, actions, ...section
}) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          {i.value.split('\n').map((line) => (
            <dd key={line}>
              <Md lang={section.lang}>{line}</Md>
            </dd>
          ))}
        </div>
      ))}
    </dl>
    {note && (
      <p className="note">
        <Md lang={section.lang}>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)

/** Certificates and approvals, with the years they were issued for. */
export const Documents: React.FC<SectionProps & { items: { years: string; title: string; text: string; links?: Action[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li key={d.title}>
          <p className="years">{d.years}</p>
          <div>
            <h3>{joined(d.title)}</h3>
            <p>
              <Md lang={section.lang}>{d.text}</Md>
            </p>
            {d.links && (
              <p className="links">
                {d.links.map((l) => (
                  <A href={l.href} key={l.href} lang={section.lang}>
                    {joined(l.label)}
                  </A>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

export const Clients: React.FC<SectionProps & { groups: { title: string; names: string[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="clients">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          <ul>
            {g.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

export const News: React.FC<SectionProps & { items: { date: string; title: string; text?: string[]; images: Media[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((n) => (
      <article className="news" key={n.title}>
        <div className="prose">
          <p className="date">{n.date}</p>
          <h2>{joined(n.title)}</h2>
          <Paragraphs lang={section.lang} text={n.text} />
        </div>
        <div className="news-photos" data-count={n.images.length}>
          {n.images.map((m) => (
            <Picture key={m.id} lang={section.lang} media={m} />
          ))}
        </div>
      </article>
    ))}
  </Section>
)

/** The way to a price: phone and e-mail, as the company gives them. */
export const Offer: React.FC<Omit<SectionProps, 'tone'> & Text> = ({ lang, title, id, text, actions }) => (
  <section className="offer" id={id}>
    <div className="wrap">
      <div className="prose">
        <h2>{title}</h2>
        <Paragraphs lang={lang} text={text} />
      </div>
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)

export const Placeholder: React.FC<SectionProps & { text: string }> = ({ lang, title, text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>
        {T[lang].todo}: {title}.
      </strong>{' '}
      <Md lang={lang}>{text}</Md>
    </p>
  </div>
)
