import React from 'react'

import { getGlobal, type FooterData, type Img, type LinkItem } from '@/components/flag/content'
import { formatDate } from '@/components/flag/dates'
import { A, Missing, Part, Photo, Rich, tie } from '@/components/flag/ui'

export type DatedItem = {
  date?: string
  /** Shown instead of a date, for example "2014" or "fără dată". */
  when?: string
  kind?: string
  label: string
  href?: string
  text?: string
  links?: LinkItem[]
}

export const DatedList: React.FC<{ items: DatedItem[] }> = ({ items }) => (
  <ul className="dated">
    {items.map((i) => (
      <li key={`${i.date}${i.label}${i.href}`}>
        {i.date ? <time dateTime={i.date}>{tie(formatDate(i.date))}</time> : <span>{i.when}</span>}
        <div>
          {i.href ? <A href={i.href}>{tie(i.label)}</A> : tie(i.label)}
          {i.text && (
            <p>
              <Rich text={i.text} />
            </p>
          )}
          {i.links && (
            <p className="dated__links">
              {i.links.map((l) => (
                <A key={l.href} href={l.href}>
                  {l.label}
                </A>
              ))}
            </p>
          )}
        </div>
      </li>
    ))}
  </ul>
)

/** Dated documents or announcements under one heading, newest first. */
export const Dated: React.FC<{ heading?: string; id?: string; intro?: string; items: DatedItem[] }> = ({
  intro,
  items,
  ...part
}) => (
  <Part {...part}>
    {intro && (
      <p>
        <Rich text={intro} />
      </p>
    )}
    <DatedList items={items} />
  </Part>
)

export const Gallery: React.FC<{ heading?: string; id?: string; intro?: string; images: Img[] }> = ({
  intro,
  images,
  ...part
}) => (
  <Part {...part}>
    {intro && (
      <p>
        <Rich text={intro} />
      </p>
    )}
    <ul className="gallery">
      {images.map((i) => (
        <li key={i.id}>
          <Photo image={i} />
        </li>
      ))}
    </ul>
  </Part>
)

export const ContactCard: React.FC<{ hours: string; hoursNote: string; meetings: string; missing: string }> = async ({
  hours,
  hoursNote,
  meetings,
  missing,
}) => {
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <Part>
      <dl className="rows rows--big">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={contact.mobileHref}>{contact.mobile}</a> (mobil)
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd>{contact.fax}</dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Sediu</dt>
          <dd>
            {contact.address}
            <p className="small">
              <Rich text={meetings} />
            </p>
          </dd>
        </div>
        <div>
          <dt>Relații cu publicul</dt>
          <dd>
            {hours}
            <p className="small">
              <Rich text={hoursNote} />
            </p>
            <Missing>{missing}</Missing>
          </dd>
        </div>
      </dl>
    </Part>
  )
}
