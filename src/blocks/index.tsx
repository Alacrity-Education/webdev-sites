import React from 'react'
import type { Action, Media } from '@/types'
import { type Fact, FactList } from '@/components/FactList'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

/** Who each course is for: the age first, in large type. */
const Ages: React.FC<SectionProps & { items: { age: string; title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="ages">
      {items.map((i) => (
        <li key={i.age}>
          <p className="age">{i.age}</p>
          <div>
            <h3>{joined(i.title)}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** The one card of the site: optional photo, title, text, optional link. */
const Cards: React.FC<
  SectionProps & { items: { title: string; id?: string; text: string[]; image?: Media; action?: Action }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li className="card" id={i.id} key={i.title}>
          {i.image && <Picture media={i.image} sizes="(min-width: 60rem) 24rem, (min-width: 40rem) 48vw, 92vw" />}
          <div className="card-text">
            <h3>{joined(i.title)}</h3>
            <Paragraphs text={i.text} />
            {i.action && (
              <p className="card-link">
                <A href={i.action.href}>{i.action.label}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Text beside one photo. */
const Split: React.FC<{ title: string; id?: string; text: string[]; image: Media; actions?: Action[]; tone?: 'grey' }> = ({
  title,
  id,
  text,
  image,
  actions,
  tone,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture media={image} sizes="(min-width: 56rem) 36rem, 92vw" />
    </div>
  </section>
)

const Gallery: React.FC<SectionProps & { items: Media[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`gallery gallery-${items.length}`}>
      {items.map((i) => (
        <li key={i.id}>
          <Picture media={i} sizes="(min-width: 60rem) 36rem, (min-width: 40rem) 48vw, 92vw" />
        </li>
      ))}
    </ul>
  </Section>
)

/** One very wide photo from edge to edge, then the text. */
const Panorama: React.FC<{ title: string; text: string[]; image: Media; actions?: Action[] }> = ({
  title,
  text,
  image,
  actions,
}) => (
  <section className="panorama">
    <Picture media={image} sizes="max(100vw, 60rem)" />
    <div className="wrap prose-row">
      <h2>{joined(title)}</h2>
      <div className="prose">
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)

/** The summer school's courses, by subject. */
const Subjects: React.FC<SectionProps & { items: { title: string; courses: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="subjects">
      {items.map((i) => (
        <div key={i.title}>
          <dt>{i.title}</dt>
          {i.courses.map((c) => (
            <dd key={c}>{c}</dd>
          ))}
        </div>
      ))}
    </dl>
  </Section>
)

/** Short titles side by side, in the same style as the subjects. */
const Themes: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="subjects themes">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </Section>
)

type Event = { title: string; when?: string; text: string[]; more?: { label: string; text: string[] }; image: Media; links?: Action[] }

/** Past events: one row each. A long exhibition text stays folded. */
const Events: React.FC<SectionProps & { items: Event[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="events">
      {items.map((e) => (
        <li key={e.title}>
          <Picture media={e.image} sizes="(min-width: 48rem) 26rem, 92vw" />
          <div className="prose">
            <h2>{joined(e.title)}</h2>
            {e.when && <p className="when">{e.when}</p>}
            <Paragraphs text={e.text} />
            {e.more && (
              <details>
                <summary>{e.more.label}</summary>
                <div className="prose">
                  <Paragraphs text={e.more.text} />
                </div>
              </details>
            )}
            {e.links?.map((l) => (
              <p key={l.href}>
                <A href={l.href}>{l.label}</A>
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  </Section>
)

const Quotes: React.FC<SectionProps & { items: { text: string; by: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className={`quotes${items.length > 1 ? ' quotes-many' : ''}`}>
      {items.map((q) => (
        <figure key={q.by}>
          <blockquote>
            <p>{joined(q.text)}</p>
          </blockquote>
          <figcaption>{q.by}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)

/** The two people to phone, as the gallery's contact page shows them. */
const People: React.FC<
  SectionProps & { items: { name: string; role: string; image: Media; phone: string; tel: string; email: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <Picture media={p.image} />
          <div>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
            <p className="phone">
              <a href={`tel:${p.tel}`}>{p.phone}</a>
            </p>
            <p>
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
  </Section>
)

/** Facts the gallery still has to supply. Marked so nobody takes them for content. */
const Placeholder: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>De completat de galerie: {title}</strong>
      <ul>
        {items.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </ul>
    </aside>
  </div>
)

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
export const BLOCKS: Record<string, React.ComponentType<never>> = {
  ages: Ages,
  cards: Cards,
  events: Events,
  facts: Facts,
  gallery: Gallery,
  panorama: Panorama,
  people: People,
  placeholder: Placeholder,
  prose: Section,
  quotes: Quotes,
  split: Split,
  subjects: Subjects,
  themes: Themes,
}
