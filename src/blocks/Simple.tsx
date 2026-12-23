import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Action, Media } from '@/types'
import { type Head, Section } from './Section'

/** Text beside a photo. */
export const Split: React.FC<Head & { title: string; actions?: Action[]; image: Media }> = ({ title, text, actions, image: m, pale, id }) => (
  <Section id={id} pale={pale}>
    <div className="split">
      <div className="stack">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={m.alt} decoding="async" height={m.height} src={m.url} width={m.width} />
    </div>
  </Section>
)

/** What the company still has to supply. */
export const Placeholder: React.FC<Head & { items: string[] }> = ({ items, ...head }) => (
  <Section {...head}>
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

/** The way to order, at the end of the home page. */
export async function Ask({ title, text }: { title: string; text: string }) {
  const c = await getCompany()
  return (
    <Section>
      <div className="ask">
        <div className="stack">
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
          <Buttons actions={[{ label: 'Deschideți catalogul', href: '/catalog' }]} />
        </div>
        <Details company={c} />
      </div>
    </Section>
  )
}

const Details: React.FC<{ company: Awaited<ReturnType<typeof getCompany>> }> = ({ company: c }) => (
  <dl className="details">
    <div>
      <dt>E-mail</dt>
      <dd>
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </dd>
    </div>
    <div>
      <dt>Adresa</dt>
      <dd>
        {c.legal}
        <span className="line">{c.address}</span>
      </dd>
    </div>
    <div>
      <dt>Program, de confirmat prin e-mail</dt>
      <dd>{c.hours}</dd>
    </div>
  </dl>
)

export async function Contact() {
  const c = await getCompany()
  return (
    <Section>
      <Details company={c} />
      <Buttons
        actions={[
          { label: 'Scrieți un e-mail', href: `mailto:${c.email}` },
          { label: 'Cereți o ofertă din catalog', href: '/catalog' },
        ]}
      />
    </Section>
  )
}
