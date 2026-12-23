import React from 'react'

import { CallState, OpenCalls } from '@/components/flag/Calls.client'
import { CHECKED, getCalls, getGlobal, type FooterData, type Img, type LinkItem } from '@/components/flag/content'
import { formatDate } from '@/components/flag/dates'
import { A, Buttons, DocList, Missing, Photo, Rich, tie } from '@/components/flag/ui'

import { callId, callPeriod, openCallProps } from './Calls'
import { DatedList, type DatedItem } from './Lists'

const Section: React.FC<{ heading: string; tint?: boolean; link?: LinkItem; children: React.ReactNode }> = ({
  heading,
  tint,
  link,
  children,
}) => (
  <section className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      <div className="section__head">
        <h2>{tie(heading)}</h2>
        {link && <A href={link.href}>{link.label}</A>}
      </div>
      {children}
    </div>
  </section>
)

export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[]; image: Img }> = ({
  title,
  lead,
  links,
  image,
}) => (
  <section className="hero">
    <div className="hero__text">
      <h1>
        <Rich text={title} />
      </h1>
      <p className="lead">
        <Rich text={lead} />
      </p>
      <Buttons links={links} />
    </div>
    <Photo image={image} eager />
  </section>
)

/** What most visitors come for: open calls, guides and forms, results. */
export const HomeStatus: React.FC<{ none: string; guides: LinkItem[]; guidesNote: string }> = async ({
  none,
  guides,
  guidesNote,
}) => {
  const calls = await getCalls()
  const last = calls[0]!
  return (
    <section className="section">
      <div className="wrap tasks">
        <div>
          <h2>Apeluri</h2>
          <OpenCalls
            calls={openCallProps(calls, '/apeluri')}
            none={
              <p>
                <strong>Niciun apel deschis.</strong> <Rich text={none} />
              </p>
            }
          />
          <p className="small">Actualizat la {tie(formatDate(CHECKED))}.</p>
          <p>
            <A href="/apeluri">Toate apelurile, cu termene</A>
          </p>
        </div>
        <div>
          <h2>Ghiduri și formulare</h2>
          <DocList items={guides} />
          <p className="small">{tie(guidesNote)}</p>
          <p>
            <A href="/masuri">Ce finanța fiecare măsură</A>
          </p>
        </div>
        <div>
          <h2>Rezultate</h2>
          <p>
            {tie(`Ultima listă finală: sesiunea ${last.session}, ${formatDate(last.selectedDate)}.`)} Proiecte selectate:{' '}
            {last.selected.length}.
          </p>
          <p>
            <A href={`/rezultate#${callId(last)}`}>Rezultatele sesiunii {last.session}</A>
          </p>
          <p>
            <A href="/rezultate">Rezultatele tuturor sesiunilor</A>
          </p>
        </div>
      </div>
    </section>
  )
}

/** The current programme: what happened, step by step, and what is still unknown. */
export const HomeProgramme: React.FC<{
  heading: string
  lead: string
  items: DatedItem[]
  missing: string
  link: LinkItem
}> = ({ heading, lead, items, missing, link }) => (
  <Section heading={heading} link={link} tint>
    <p className="lead">
      <Rich text={lead} />
    </p>
    <DatedList items={items} />
    <Missing>{missing}</Missing>
  </Section>
)

/** Every session on one line, newest first. */
export const HomeCalls: React.FC<{ heading: string; link: LinkItem }> = async ({ heading, link }) => {
  const calls = await getCalls()
  return (
    <Section heading={heading} link={link}>
      <ul className="sessions">
        {calls.map((c) => {
          const p = callPeriod(c)
          return (
            <li key={c.id}>
              <h3>
                <A href={`/apeluri#${callId(c)}`}>Sesiunea {c.session}</A>
              </h3>
              <p>
                {c.parts.length === 1 ? 'Măsura' : 'Măsurile'} {c.parts.map((x) => x.measure).join(', ')}
              </p>
              <p>
                {tie(formatDate(p.from))} – {tie(formatDate(p.to))}
              </p>
              <CallState {...p} checked={CHECKED} />
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

export const HomeTerritory: React.FC<{
  heading: string
  text: string
  places: string[]
  note: string
  links: LinkItem[]
  image: Img
  caption: string
}> = ({ heading, text, places, note, links, image, caption }) => (
  <section className="section section--tint">
    <div className="wrap split">
      <div>
        <h2>{heading}</h2>
        <p>
          <Rich text={text} />
        </p>
        <ul className="bullets">
          {places.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="small">
          <Rich text={note} />
        </p>
        <Buttons links={links} />
      </div>
      <figure className="picture">
        <Photo image={image} />
        <figcaption>{tie(caption)}</figcaption>
      </figure>
    </div>
  </section>
)

export const HomeNews: React.FC<{ heading: string; items: DatedItem[]; link: LinkItem }> = ({
  heading,
  items,
  link,
}) => (
  <Section heading={heading} link={link}>
    <DatedList items={items} />
  </Section>
)

export const HomeContact: React.FC<{ heading: string; text: string }> = async ({ heading, text }) => {
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{heading}</h2>
          <p>
            <Rich text={text} />
          </p>
        </div>
        <p className="ask__links">
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <A href="/contact">Adresă și program</A>
        </p>
      </div>
    </section>
  )
}
