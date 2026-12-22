import React from 'react'
import { Photos } from '@/components/Photos'
import { A, Buttons, Mails, Marks, Phones, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Media } from '@/types'

const t = UI.ro

const Paragraphs = ({ body }: { body?: string[] }) =>
  body?.map((p) => (
    <p key={p}>
      <Text>{p}</Text>
    </p>
  ))

const Source = ({ children }: { children?: string }) =>
  children && (
    <p className="small">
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
    <div className={flip ? 'split flip' : 'split'}>
      <div className="split-text">
        {title && <h2>{title}</h2>}
        <Paragraphs body={body} />
        <Marks items={list} />
        <Source>{source}</Source>
        <Buttons actions={actions} />
      </div>
      <Picture media={image} />
    </div>
  </Section>
)

/** Two things of equal weight side by side. With a section title, the two titles go one level down. */
export const Pair = ({
  items,
  list,
  source,
  ...section
}: SectionProps & {
  items: { title: string; image: Media; body: string[]; action?: Action }[]
  list?: string[]
  source?: string
}) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="pair">
        {items.map((i) => (
          <div className="pair-item" key={i.title}>
            <Picture media={i.image} />
            <H>{i.title}</H>
            <Paragraphs body={i.body} />
            <Buttons actions={i.action && [i.action]} />
          </div>
        ))}
      </div>
      {(list || source) && (
        <div className="pair-more">
          <Marks items={list} />
          <Source>{source}</Source>
        </div>
      )}
    </Section>
  )
}

export const Gallery = ({ images, ...section }: SectionProps & { images: Media[] }) => (
  <Section {...section}>
    <Photos images={images} />
  </Section>
)

/** The ways to book that the organisation has today: its own form, phone, e-mail. Never a form of ours. */
export const Booking = async ({
  form,
  phoneText,
  emailText,
  ...section
}: SectionProps & { form: { title: string; body: string[]; action: Action }; phoneText: string; emailText: string }) => {
  const site = await getSite()
  return (
    <Section {...section}>
      <div className="booking">
        <div className="booking-main">
          <h2>{form.title}</h2>
          <Paragraphs body={form.body} />
          <Buttons actions={[form.action]} />
        </div>
        <div>
          <h2>{t.phone}</h2>
          <p>{phoneText}</p>
          <Phones phones={site.phones} />
        </div>
        <div>
          <h2>{t.email}</h2>
          <p>{emailText}</p>
          <Mails emails={site.emails} />
        </div>
      </div>
    </Section>
  )
}

const Lines = ({ lines }: { lines: string[] }) => lines.map((l) => <span key={l}>{l}</span>)

export const Contact = async ({ image, ...section }: SectionProps & { image: Media }) => {
  const site = await getSite()
  return (
    <Section {...section}>
      <div className="split contact">
        <div className="split-text">
          <h2>{t.phone}</h2>
          <Phones phones={site.phones} />
          <h2>{t.email}</h2>
          <Mails emails={site.emails} />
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
