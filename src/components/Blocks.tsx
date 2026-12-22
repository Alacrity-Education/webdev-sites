import React from 'react'
import { getCompany } from '@/data/site'
import { shown, T, tel } from '@/site/strings'
import type { Action, Block, Lang, Media } from '@/types'
import { A, Buttons, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

type Base = { lang: Lang; title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ lang, title, text, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{title}</h2>}
          <Paragraphs lang={lang} text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

/** The things people come for, each with a photo and its own page. */
const Services: React.FC<Base & { items: { title: string; text: string; href: string; image: Media }[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="cards">
      {items.map((i) => (
        <li className="card" key={i.href}>
          <Picture lang={s.lang} media={i.image} />
          <h2>
            <A href={i.href} lang={s.lang}>
              {i.title}
            </A>
          </h2>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Text beside a photo. `shape: "tall"` for portraits, `natural` for small files that must not be enlarged. */
const Split: React.FC<Base & { image: Media; shape?: 'tall' | 'natural'; flip?: boolean; note?: string; actions?: Action[] }> = ({
  image, shape, flip, note, actions, title, text, ...s
}) => (
  <Section {...s}>
    <div className={`split${shape ? ` split-${shape}` : ''}${flip ? ' split-flip' : ''}`}>
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs lang={s.lang} text={text} />
        <Buttons actions={actions} lang={s.lang} />
      </div>
      <figure>
        <Picture lang={s.lang} media={image} />
        {note && <figcaption>{note}</figcaption>}
      </figure>
    </div>
  </Section>
)

const Text: React.FC<Base & { note?: string; list?: string[]; actions?: Action[] }> = ({ list, note, actions, ...s }) => (
  <Section {...s}>
    {list && (
      <ul className="rings">
        {list.map((i) => (
          <li key={i}>
            <Md lang={s.lang}>{i}</Md>
          </li>
        ))}
      </ul>
    )}
    {note && (
      <p className="source">
        <Md lang={s.lang}>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} lang={s.lang} />
  </Section>
)

const Gallery: React.FC<Base & { images: Media[]; square?: boolean; more?: Action }> = ({ images, square, more, ...s }) => (
  <Section {...s}>
    <Photos images={images} lang={s.lang} square={square} />
    {more && (
      <p className="more">
        <A href={more.href} lang={s.lang}>
          {more.label}
        </A>
      </p>
    )}
  </Section>
)

/** Links to the parts of a long page. */
const Jump: React.FC<{ lang: Lang; label: string; items: Action[] }> = ({ lang, label, items }) => (
  <nav aria-label={label} className="wrap jump">
    <ul>
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href} lang={lang}>
            {i.label}
          </A>
        </li>
      ))}
    </ul>
  </nav>
)

const Timeline: React.FC<Base & { items: { when: string; text: string[] }[]; note?: string }> = ({ items, note, ...s }) => (
  <Section {...s}>
    <dl className="rows">
      {items.map((i) => (
        <div key={i.when}>
          <dt>{i.when}</dt>
          {i.text.map((t) => (
            <dd key={t}>
              <Md lang={s.lang}>{t}</Md>
            </dd>
          ))}
        </div>
      ))}
    </dl>
    {note && (
      <p className="source">
        <Md lang={s.lang}>{note}</Md>
      </p>
    )}
  </Section>
)

type EventItem = { date: string; iso: string; title: string; text: string[]; image?: Media; link?: Action }
const Events: React.FC<Base & { items: EventItem[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="events">
      {items.map((e) => (
        <li key={e.iso + e.title}>
          <time dateTime={e.iso}>{e.date}</time>
          <div>
            <h3>{e.title}</h3>
            <Paragraphs lang={s.lang} text={e.text} />
            {e.link && (
              <p>
                <A href={e.link.href} lang={s.lang}>
                  {e.link.label}
                </A>
              </p>
            )}
          </div>
          {e.image && <Picture lang={s.lang} media={e.image} />}
        </li>
      ))}
    </ul>
  </Section>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ lang: Lang; text: string }> = ({ lang, text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>{T[lang].missing}</strong> {text}
    </p>
  </div>
)

const Phones: React.FC<{ lang: Lang; phones: string[] }> = ({ lang, phones }) =>
  phones.map((p) => (
    <a className="phone" href={tel(p)} key={p}>
      {shown(p, lang)}
    </a>
  ))

/** The closing strip of the pages that sell something. */
const Ask = async ({ lang, title, text }: { lang: Lang; title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <p>
            {c.street[lang]}, {c.city[lang]}
            <br />
            {c.hours[lang]}. {c.hoursNote[lang]}
          </p>
        </div>
        <Buttons
          actions={[
            { label: shown(c.phones[0]!, lang), href: tel(c.phones[0]!) },
            { label: c.email, href: `mailto:${c.email}` },
          ]}
          lang={lang}
        />
      </div>
    </section>
  )
}

const Contact = async ({ lang, image }: { lang: Lang; image: Media }) => {
  const c = await getCompany()
  const t = T[lang]
  return (
    <Section lang={lang}>
      <div className="split split-top">
        <dl className="rows contact">
          <div>
            <dt>{t.phone}</dt>
            <dd>
              <Phones lang={lang} phones={c.phones} />
            </dd>
          </div>
          <div>
            <dt>{t.email}</dt>
            <dd>
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t.fax}</dt>
            <dd>
              {shown(c.fax, lang)}
              <br />
              <span className="small">{c.faxNote[lang]}</span>
            </dd>
          </div>
          <div>
            <dt>{t.address}</dt>
            <dd>
              {c.street[lang]}
              <br />
              {c.city[lang]}
              <br />
              <A href={c.map} lang={lang}>
                {t.map}
              </A>
            </dd>
          </div>
          <div>
            <dt>{t.hours}</dt>
            <dd>
              <strong>{c.hours[lang]}</strong>
              <br />
              {c.hoursNote[lang]}
            </dd>
          </div>
          <div>
            <dt>{t.company}</dt>
            <dd>
              {c.name}, {c.form[lang]}
              <br />
              {t.register}: {c.register}
              <br />
              {t.taxId}: {c.taxId}
            </dd>
          </div>
        </dl>
        <figure>
          <Picture lang={lang} media={image} />
        </figure>
      </div>
    </Section>
  )
}

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  contact: Contact,
  events: Events as AnyBlock,
  gallery: Gallery as AnyBlock,
  jump: Jump as AnyBlock,
  placeholder: Placeholder as AnyBlock,
  services: Services as AnyBlock,
  split: Split as AnyBlock,
  text: Text as AnyBlock,
  timeline: Timeline as AnyBlock,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
