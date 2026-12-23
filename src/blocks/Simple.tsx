import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Address, Hours } from '@/components/Place'
import { HolidayNote } from '@/hours/HolidayNote'
import { getClinic } from '@/data/site'
import type { Action, Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Dots, Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps> = (section) => <Section {...section} />

/** Home page: phone, address and hours in one row under the first screen. */
export const Visit: React.FC = async () => {
  const { contact, address, hours } = await getClinic()
  return (
    <section aria-label="Date de contact" className="visit">
      <div className="wrap">
        <div>
          <h2>Programări</h2>
          {[contact.phone, contact.mobile].map((p) => (
            <a className="big line" href={tel(p)} key={p}>
              {p}
            </a>
          ))}
        </div>
        <div>
          <h2>Adresă</h2>
          <Address address={address} />
          <small>{address.landmark}</small>
        </div>
        <div>
          <h2>Program</h2>
          <Hours hours={hours} />
        </div>
      </div>
    </section>
  )
}

/** Large links, one on each row, with what is found behind them. */
export const Doors: React.FC<SectionProps & { items: (Action & { text: string })[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="doors">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{i.label}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Text with one of the centre's photos beside it. */
export const Beside: React.FC<SectionProps & { photo: Media; items?: string[] }> = ({ photo, items, title, text, actions, tone, id }) => (
  <Section id={id} tone={tone}>
    <div className="beside">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        {items && <Dots items={items} />}
        <Buttons actions={actions} outlined />
      </div>
      <Picture media={photo} />
    </div>
  </Section>
)

/** The days that have fixed hours. */
export const Days: React.FC<SectionProps & { items: { day: string; what: string; time: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <HolidayNote />
    <ul className="days">
      {items.map((i) => (
        <li key={i.day}>
          <h3>{i.day}</h3>
          <strong>{i.what}</strong>
          <span>{joined(i.time)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

type Practice = { title: string; people: { name: string; role: string }[]; when: string }

/** Speciality, physicians and when they consult. */
export const Practices: React.FC<SectionProps & { items: Practice[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="practices">
      {items.map((i) => (
        <li key={i.title}>
          <h2>{i.title}</h2>
          <div className="practice-people">
            {i.people.map((p) => (
              <p key={p.name}>
                <strong>{p.name}</strong>
                {p.role}
              </p>
            ))}
          </div>
          <p>{joined(i.when)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

type Item = { id: string; title: string; text?: string[]; lists?: { title?: string; items: string[] }[]; after?: string[]; missing?: string; links?: Action[] }

/** Title on the left, text and lists on the right. */
export const Articles: React.FC<{ items: Item[]; jump?: boolean }> = ({ items, jump }) => (
  <div className="wrap articles">
    {jump && (
      <nav aria-label="Pe această pagină" className="jump">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{i.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    )}
    {items.map((i) => (
      <article className="article" id={i.id} key={i.id}>
        <h2>{i.title}</h2>
        <div className="stack">
          <Paragraphs text={i.text} />
          {i.lists && (
            <div className="lists" data-count={i.lists.length}>
              {i.lists.map((l) => (
                <div key={l.title ?? i.id}>
                  {l.title && <h3>{l.title}</h3>}
                  <Dots items={l.items} />
                </div>
              ))}
            </div>
          )}
          <Paragraphs text={i.after} />
          {i.missing && <Missing text={i.missing} />}
          <Buttons actions={i.links} outlined />
        </div>
      </article>
    ))}
  </div>
)

export const Photos: React.FC<SectionProps & { items: Media[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {items.map((m) => (
        <li key={m.id}>
          <Picture media={m} />
        </li>
      ))}
    </ul>
  </Section>
)

export const Contact: React.FC<SectionProps> = async (section) => {
  const { contact, address, hours } = await getClinic()
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>Telefon fix</dt>
          <dd>
            <a className="big" href={tel(contact.phone)}>
              {contact.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>Telefon mobil</dt>
          <dd>
            <a className="big" href={tel(contact.mobile)}>
              {contact.mobile}
            </a>
          </dd>
        </div>
        <div>
          <dt>E-mail pentru programări</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail de contact</dt>
          <dd>
            <a href={`mailto:${contact.emailGeneral}`}>{contact.emailGeneral}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <Address address={address} />
            <small>{address.landmark}</small>
            <A href={address.map}>Caută adresa pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            <Hours hours={hours} />
          </dd>
        </div>
      </dl>
    </Section>
  )
}
