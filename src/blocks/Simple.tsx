import React from 'react'
import { Photos } from '@/components/Photos'
import { RatesTable } from '@/components/RatesTable'
import { A, Buttons, Marks, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getRates, getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Media } from '@/types'
import { tel } from '@/utilities/site'

const t = UI.ro

const Paragraphs = ({ body }: { body?: string[] }) =>
  body?.map((p) => (
    <p key={p}>
      <Text>{p}</Text>
    </p>
  ))

const Source = ({ children }: { children?: string }) =>
  children && (
    <p className="small source">
      <Text>{children}</Text>
    </p>
  )

/** Text beside a photo. `list` adds a list with bullets. */
export const Split = ({
  title,
  body,
  image,
  flip,
  list,
  source,
  actions,
  ...section
}: SectionProps & { body?: string[]; image: Media; flip?: boolean; list?: string[]; source?: string; actions?: Action[] }) => (
  <Section {...section}>
    <div className={['split', flip && 'flip', image.width < 500 && 'split-small'].filter(Boolean).join(' ')}>
      <div className="split-text">
        {title && <h2>{title}</h2>}
        <Paragraphs body={body} />
        <Marks items={list} />
        <Source>{source}</Source>
        <Buttons actions={actions} />
      </div>
      {/* Small published photos are not stretched to the full column. */}
      <div className="split-photo" style={{ maxWidth: Math.round(image.width * 1.1) }}>
        <Picture className={image.height > image.width ? 'tall' : undefined} media={image} />
      </div>
    </div>
  </Section>
)

/** Photo, title and a sentence. With `href` the title is a link. */
export const Cards = ({
  items,
  source,
  ...section
}: SectionProps & { items: { title: string; text: string; image: Media; href?: string }[]; source?: string }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((c) => (
          <li key={c.title}>
            <Picture media={c.image} />
            <H>{c.href ? <A href={c.href}>{c.title}</A> : c.title}</H>
            <p>
              <Text>{c.text}</Text>
            </p>
          </li>
        ))}
      </ul>
      <Source>{source}</Source>
    </Section>
  )
}

/** The rates in content/globals/rates.json, so that every page shows the same figures. */
export const Rates = async ({ actions, ...section }: SectionProps & { actions?: Action[] }) => {
  const [rates, site] = [await getRates(), await getSite()]
  const { number } = site.phones[site.headerPhone]!
  return (
    <Section {...section}>
      <div className="rates">
        <RatesTable periods={rates.periods} rows={rates.rows} />
        <div>
          <p>
            <Text>{rates.note}</Text>
          </p>
          <Source>{rates.source}</Source>
          <Buttons actions={[...(actions ?? []), { label: `${t.call} ${number}`, href: tel(number) }]} />
        </div>
      </div>
    </Section>
  )
}

/** Short facts, each under its own small heading. */
export const Facts = ({
  items,
  source,
  actions,
  ...section
}: SectionProps & { items: { term: string; text: string }[]; source?: string; actions?: Action[] }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.term}>
          <dt>{f.term}</dt>
          <dd>
            <Text>{f.text}</Text>
          </dd>
        </div>
      ))}
    </dl>
    <Source>{source}</Source>
    <Buttons actions={actions} />
  </Section>
)

/** Several lists side by side, each with its own heading. */
export const Lists = ({
  groups,
  source,
  actions,
  ...section
}: SectionProps & { groups: { title: string; items: string[] }[]; source?: string; actions?: Action[] }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="lists">
        {groups.map((g) => (
          <div key={g.title}>
            <H>{g.title}</H>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Source>{source}</Source>
      <Buttons actions={actions} />
    </Section>
  )
}

/** Places to visit. The published pictures are 150 px wide, so they keep their own size. */
export const Sights = ({ items, ...section }: SectionProps & { items: { title: string; text: string; image: Media }[] }) => (
  <Section {...section}>
    <ul className="sights">
      {items.map((s) => (
        <li key={s.title}>
          <Picture media={s.image} />
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

export const Gallery = ({ images, note, ...section }: SectionProps & { images: Media[]; note?: string }) => (
  <Section {...section}>
    <Photos images={images} />
    {note && (
      <p className="photos-note">
        <Text>{note}</Text>
      </p>
    )}
  </Section>
)

/** The ways to book that the organisation has today: phone and e-mail. Never a form of ours. */
export const Booking = async ({ phoneText, emailText, ...section }: SectionProps & { phoneText: string[]; emailText: string[] }) => {
  const site = await getSite()
  const { number } = site.phones[site.headerPhone]!
  return (
    <Section {...section}>
      <div className="booking">
        <div>
          <h2>{t.phone}</h2>
          <p className="booking-way">
            <a href={tel(number)}>{number}</a>
          </p>
          <Paragraphs body={phoneText} />
        </div>
        <div>
          <h2>{t.email}</h2>
          <p className="booking-way">
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <Paragraphs body={emailText} />
        </div>
      </div>
    </Section>
  )
}

const Lines = ({ lines }: { lines: string[] }) => lines.map((l) => <span key={l}>{l}</span>)

export const Contact = async ({ image, ...section }: SectionProps & { image: Media }) => {
  const site = await getSite()
  const { number } = site.phones[site.headerPhone]!
  return (
    <Section {...section}>
      <div className="split contact">
        <div className="split-text">
          <h2>{t.phone}</h2>
          <p className="booking-way">
            <a href={tel(number)}>{number}</a>
          </p>
          <h2>{t.email}</h2>
          <p>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <h2>{t.address}</h2>
          <address>
            <Lines lines={site.address} />
          </address>
          <p>
            {t.gps}: <span className="nowrap">{site.gps}</span>
            <br />
            <A href={site.mapUrl}>{t.mapLink}</A>
          </p>
          <h2>{t.company}</h2>
          <address>
            <Lines lines={site.company} />
          </address>
        </div>
        <Picture media={image} />
      </div>
    </Section>
  )
}

/** Something the organisation still has to supply. */
export const Gap = ({ text, tone }: { text: string; tone?: 'tint' }) => (
  <div className={tone === 'tint' ? 'gap-band tint' : 'gap-band'}>
    <div className="wrap">
      <p className="gap">
        <strong>{t.gap}</strong> <Text>{text}</Text>
      </p>
    </div>
  </div>
)
