import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action, Media } from '@/types'
import { type Head, Section } from './Section'

/** Text beside photos. */
export const Split: React.FC<Head & { title: string; actions?: Action[]; images: Media[] }> = ({ title, text, actions, images, pale, id }) => (
  <Section id={id} pale={pale}>
    <div className="split">
      <div className="stack">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div className="split-images">
        {images.map((m) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={m.alt} decoding="async" height={m.height} key={m.id} loading="lazy" src={m.url} width={m.width} />
        ))}
      </div>
    </div>
  </Section>
)

/** Text in a readable width, beside its heading on wide screens. */
export const Text: React.FC<Head & { actions?: Action[]; source?: string }> = ({ title, text, actions, source, pale, id }) => (
  <Section id={id} pale={pale}>
    <div className={title ? 'titled' : undefined}>
      {title && <h2>{joined(title)}</h2>}
      <div className="prose stack">
        <Paragraphs text={text} />
        {source && (
          <p className="source">
            <Md>{source}</Md>
          </p>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Steps in order. */
export const Steps: React.FC<Head & { items: { title: string; text: string }[] }> = ({ items, ...head }) => (
  <Section {...head}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>
            <Md>{s.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

/** Services: a name, what it covers. */
export const Services: React.FC<Head & { items: { title: string; text?: string; list?: string[] }[] }> = ({ items, ...head }) => (
  <Section {...head}>
    <div className="services">
      {items.map((s) => (
        <div key={s.title}>
          <h2>{joined(s.title)}</h2>
          <div>
            {s.text && (
              <p>
                <Md>{s.text}</Md>
              </p>
            )}
            {s.list && (
              <ul>
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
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
