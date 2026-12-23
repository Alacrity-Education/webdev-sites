import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Phones, PlaceInfo } from '@/components/PlaceInfo'
import { getCompany, getPlace } from '@/data/site'
import type { Action, Media, PlaceId } from '@/types'
import { Section, type SectionProps } from './Section'

/** Home page: the shop and the workshop, side by side. */
export const Places: React.FC<{ items: { place: PlaceId; title: string; image: Media; text: string; more: Action }[] }> = ({ items }) => (
  <Section>
    <div className="places">
      {items.map((i) => (
        <article key={i.place}>
          <Picture media={i.image} />
          <h2>{i.title}</h2>
          <p>{i.text}</p>
          <p className="more">
            <A href={i.more.href}>{i.more.label}</A>
          </p>
          <PlaceInfo id={i.place} />
        </article>
      ))}
    </div>
  </Section>
)

/** Top of the shop and workshop pages: one wide photo and how to get there. */
export const Visit: React.FC<{ place: PlaceId; image: Media }> = ({ place, image }) => (
  <Section>
    <div className="visit">
      <Picture media={image} priority />
      <PlaceInfo id={place} />
    </div>
  </Section>
)

export const Contact: React.FC<{ items: { place: PlaceId; title: string; image: Media }[] }> = ({ items }) => (
  <Section>
    <div className="places contact">
      {items.map((i) => (
        <article id={i.place} key={i.place}>
          <h2>{i.title}</h2>
          <PlaceInfo id={i.place} />
          <Picture media={i.image} />
        </article>
      ))}
    </div>
  </Section>
)

export async function Emails({ title, tone }: SectionProps) {
  const { emails } = await getCompany()
  return (
    <Section title={title} tone={tone}>
      <ul className="emails">
        {emails.map((e) => (
          <li key={e}>
            <a href={`mailto:${e}`}>{e}</a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const BODY = 'Bună ziua,\n\nAș dori o ofertă pentru:\n\nAdresa:\nTelefon:\n'
export async function Offer({ id, title, text, place }: { id: string; title: string; text: string; place: PlaceId }) {
  const [{ phones }, { emails }] = await Promise.all([getPlace(place), getCompany()])
  return (
    <section className="offer" id={id}>
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div>
          <Phones phones={phones} />
          <p className="actions">
            <a className="btn" href={`mailto:${emails[0]}?subject=${encodeURIComponent('Cerere de ofertă mobilier')}&body=${encodeURIComponent(BODY)}`}>
              Scrie un e-mail
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export async function List({ items, note, place, id, ...section }: SectionProps & { id?: string; items: string[]; note?: string; place?: PlaceId }) {
  const phones = place ? (await getPlace(place)).phones : []
  return (
    <Section id={id} {...section}>
      <ul className="list" data-short={items.length < 6 || undefined}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      {note && (
        <div className="list-note">
          <p>{note}</p>
          {phones.length > 0 && <Phones phones={phones} />}
        </div>
      )}
    </Section>
  )
}
