import React from 'react'
import { Buttons, joined, T } from '@/components/Text'
import type { Action, Block, Lang } from '@/types'

type Common = { lang: Lang; id?: string; title?: string; intro?: string; actions?: Action[]; tone?: 'pale' }
type Fact = [label: string, value: string]

const Section: React.FC<Common & { className?: string; children?: React.ReactNode }> = ({ lang, id, title, intro, actions, tone, className, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap ${className ?? ''}`}>
      {title && (
        <div className="section-head">
          <h2>{joined(title)}</h2>
          {intro && (
            <p>
              <T lang={lang}>{intro}</T>
            </p>
          )}
          <Buttons actions={actions} lang={lang} />
        </div>
      )}
      {children}
    </div>
  </section>
)

/** Short lists side by side, in large type: what the company does and for which water. */
const Lists: React.FC<Common & { lists: { title: string; items: string[] }[] }> = ({ lists, ...section }) => (
  <Section {...section} className="lists">
    {lists.map((l) => (
      <div key={l.title}>
        <h3>{l.title}</h3>
        <ul>
          {l.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)

/** Telephone numbers and e-mail in large type, with a line about each. */
const Call: React.FC<Common & { links: (Action & { note: string })[] }> = ({ links, ...section }) => (
  <Section {...section} className="split">
    <ul className="call">
      {links.map((l) => (
        <li key={l.href}>
          <span>{l.note}</span>
          <a href={l.href}>{joined(l.label)}</a>
        </li>
      ))}
    </ul>
  </Section>
)

/** A plain list beside its heading. */
const Points: React.FC<Common & { items: string[] }> = ({ items, actions, ...section }) => (
  <Section {...section} className="split">
    <div>
      <ul className="points">
        {items.map((i) => (
          <li key={i}>{joined(i)}</li>
        ))}
      </ul>
      <Buttons actions={actions} lang={section.lang} />
    </div>
  </Section>
)

/** The company's details, and the streets around the address (public/harta.svg, 1 px = 1 m, the address in the middle). */
const Contact: React.FC<Common & { facts: Fact[]; map: { alt: string; pin: string; link: Action; labels: { text: string; x: number; y: number; turn?: number }[] } }> = ({ facts, map, lang, ...section }) => (
  <Section {...section} className="contact" lang={lang}>
    <dl className="facts">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value.split('\n').map((line) => (
              <p key={line}>
                <T lang={lang}>{line}</T>
              </p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
    <figure className="map">
      <div className="map-view">
        <div className="map-sheet">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={map.alt} height="800" src="/harta.svg" width="1600" />
          {map.labels.map((l) => (
            <span aria-hidden="true" className="map-label" key={l.text} style={{ left: 800 + l.x, top: 400 + l.y, rotate: `${l.turn ?? 0}deg` }}>
              {l.text}
            </span>
          ))}
          <span aria-hidden="true" className="map-pin" />
          <span aria-hidden="true" className="map-name">
            {joined(map.pin)}
          </span>
        </div>
      </div>
      <figcaption>
        <a className="map-link" href={map.link.href}>
          {joined(map.link.label)}
          <span aria-hidden="true">{'\u2060\u00a0↗'}</span>
          <span className="sr">{lang === 'ro' ? ' (pe alt site)' : ' (on another website)'}</span>
        </a>
        <span>
          © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
        </span>
      </figcaption>
    </figure>
  </Section>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
const Placeholder: React.FC<{ lang: Lang; items: string[] }> = ({ lang, items }) => (
  <div className="wrap">
    <aside className="placeholder">
      <strong>{lang === 'ro' ? 'De completat' : 'To be completed'}</strong>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </aside>
  </div>
)

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = { lists: Lists, call: Call, points: Points, contact: Contact, placeholder: Placeholder } as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
