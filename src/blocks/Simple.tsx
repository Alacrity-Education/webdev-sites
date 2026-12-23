import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { getPharmacy } from '@/data/site'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)

/** Text beside a photo, which is never shown larger than it is. */
export const Photo: React.FC<SectionProps & { image: Media; actions?: Action[] }> = ({ image, actions, id, title, text, tone }) => (
  <Section id={id} tone={tone}>
    <div className="split split-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={image.alt} decoding="async" height={image.height} loading="lazy" src={image.url} width={image.width} />
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Short items, each behind the green cross. */
export const List: React.FC<SectionProps & { items: string[]; after?: string[]; actions?: Action[] }> = ({ items, after, actions, ...section }) => (
  <Section {...section}>
    <ul className="crosses">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
    {after && (
      <div className="after stack">
        <Paragraphs text={after} />
      </div>
    )}
    {actions && (
      <div className="after">
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)

export const Cards: React.FC<SectionProps & { items: { title: string; text: string; action: Action }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li className="card" key={c.title}>
          <h3>{c.title}</h3>
          <p>
            <Md>{c.text}</Md>
          </p>
          <p className="card-link">
            <A href={c.action.href}>{c.action.label}</A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Year, then what happened. */
export const Timeline: React.FC<SectionProps & { items: { year: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="years">
      {items.map((i) => (
        <li key={i.year}>
          <strong>{i.year}</strong>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

/** What a device measures and in which programmes, with the published price. */
type Program = { name: string; includes: string; price: string }
export const Measure: React.FC<
  SectionProps & { listTitle?: string; items?: { label: string; text?: string }[]; between?: string[]; programsTitle: string; ask: string; programs: Program[]; after?: string[] }
> = ({ listTitle, items, between, programsTitle, ask, programs, after, ...section }) => (
  <Section {...section}>
    <div className="split split-top">
      {items && (
        <div>
          <h3>{listTitle}</h3>
          <ul className="crosses crosses-one">
            {items.map((i) => (
              <li key={i.label}>
                <strong>{i.label}</strong>
                {i.text && <span>{joined(i.text)}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <h3>{programsTitle}</h3>
        <p className="ask">
          <Md>{ask}</Md>
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Program</th>
              <th scope="col">Ce măsoară</th>
              <th scope="col">Preț cu TVA</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr key={p.name}>
                <th scope="row">{p.name}</th>
                <td>{p.includes}</td>
                <td>{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {after && (
          <div className="after stack">
            <Paragraphs text={after} />
          </div>
        )}
      </div>
    </div>
  </Section>
)

export const Job: React.FC<SectionProps & { parts: { title: string; items: string[] }[] }> = ({ parts, ...section }) => (
  <Section {...section}>
    <div className="job">
      {parts.map((p) => (
        <div key={p.title}>
          <h3>{p.title}</h3>
          <ul className="dots">
            {p.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Something the pharmacy still has to supply. */
export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </Section>
)

/** The first letters under which the official product list opens. */
const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
export const Letters: React.FC<SectionProps & { all: string; note: string }> = async ({ all, note, ...section }) => {
  const { priceList } = await getPharmacy()
  return (
    <Section {...section}>
      <ul className="letters">
        {LETTERS.map((l) => (
          <li key={l}>
            <a href={`${priceList}?currentpage=1&litera=${l}`}>
              <span className="sr">Produse care încep cu </span>
              {l}
            </a>
          </li>
        ))}
      </ul>
      <div className="letters-foot">
        <Buttons actions={[{ label: all, href: priceList }]} />
        <p>
          <Md>{note}</Md>
        </p>
      </div>
    </Section>
  )
}
