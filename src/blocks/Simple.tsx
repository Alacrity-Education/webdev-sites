import React from 'react'
import { A, Buttons, Mail, Picture, Section, type SectionProps, Tel, Text } from '@/components/ui'
import { getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Media, Unit } from '@/types'
import { mapSearch } from '@/utilities/site'

const t = UI.ro

const Source = ({ children }: { children?: string }) =>
  children && (
    <p className="small source">
      <Text>{children}</Text>
    </p>
  )

/** Short facts, each under its own small heading. */
export const Facts = ({
  items,
  source,
  actions,
  columns = 2,
  ...section
}: SectionProps & { items: { term: string; text: string }[]; source?: string; actions?: Action[]; columns?: 2 | 3 }) => (
  <Section {...section}>
    <dl className={columns === 3 ? 'facts facts-3' : 'facts'}>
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

type Guests = { size: string; where: string; href: string; text: string; phone: string }

/** Where an event fits, by the number of guests. */
export const GuestList = ({ items, source, actions, ...section }: SectionProps & { items: Guests[]; source?: string; actions?: Action[] }) => (
  <Section {...section}>
    <ul className="guests">
      {items.map((g) => (
        <li key={g.where}>
          <p className="guests-size">{g.size}</p>
          <div>
            <h3>
              <A href={g.href}>{g.where}</A>
            </h3>
            <p>{g.text}</p>
          </div>
          <p className="guests-phone">
            <Tel number={g.phone} />
          </p>
        </li>
      ))}
    </ul>
    <Source>{source}</Source>
    <Buttons actions={actions} />
  </Section>
)

const Details = ({ unit }: { unit: Unit }) => (
  <dl className="details">
    <div>
      <dt>{t.phone}</dt>
      <dd className="details-phone">
        {unit.phones.map((p) => (
          <Tel key={p} number={p} />
        ))}
      </dd>
    </div>
    <div>
      <dt>{t.email}</dt>
      <dd>
        <Mail address={unit.email} />
      </dd>
    </div>
    <div>
      <dt>{t.address}</dt>
      <dd>
        {unit.address.map((l) => (
          <span className="line" key={l}>
            {l}
          </span>
        ))}
        <A href={mapSearch(unit.map)}>{t.mapLink}</A>
      </dd>
    </div>
  </dl>
)

/** One unit's phone, e-mail and address beside its photo: the ways to book that the firm has today. */
export const UnitContact = async ({ unit, image, flip, ...section }: SectionProps & { unit: string; image: Media; flip?: boolean }) => {
  const found = (await getSite()).units.find((u) => u.id === unit)
  if (!found) throw new Error(`content/pages: unknown unit "${unit}"`)
  const { title, ...rest } = section
  return (
    <Section {...rest}>
      <div className={flip ? 'split flip' : 'split'}>
        <div className="split-text">
          {title && <h2>{title}</h2>}
          <Details unit={found} />
          <p className="small">{found.note}</p>
        </div>
        <Picture className="split-photo" eager media={image} />
      </div>
    </Section>
  )
}

/** Every unit with its contact details. */
export const Units = async ({ source, ...section }: SectionProps & { source?: string }) => (
  <Section {...section}>
    <ul className="units">
      {(await getSite()).units.map((u) => (
        <li key={u.id}>
          <h3>
            <A href={u.page}>{u.name}</A>
          </h3>
          <Details unit={u} />
          <p className="small">{u.note}</p>
        </li>
      ))}
    </ul>
    <Source>{source}</Source>
  </Section>
)

/** The firm's own office. */
export const Office = async ({ source, ...section }: SectionProps & { source?: string }) => {
  const site = await getSite()
  const unit = { address: [site.company, ...site.address], map: 'Bulevardul Revoluției 26, Arad', phones: [site.phone], email: site.email }
  return (
    <Section {...section}>
      <div className="office">
        <Details unit={unit as Unit} />
      </div>
      <Source>{source}</Source>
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
