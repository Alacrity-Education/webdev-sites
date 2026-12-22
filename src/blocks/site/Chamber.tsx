import React from 'react'

import { getBoard, getCourts, getExecutors, getFooter, type Img, tel } from '@/components/site/content'
import { CourtList } from '@/components/site/CourtList'
import { CourtMap } from '@/components/site/CourtMap'
import { ExecutorSearch } from '@/components/site/ExecutorSearch'
import { Mail, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

/** First screen: the search and the map of the ten courts. */
export const HomeHero: React.FC<{ title: string; lead: string; note: string }> = async ({ title, lead, note }) => (
  <section className="home-hero">
    <div className="wrap home-hero__grid">
      <div>
        <h1>{nb(title)}</h1>
        <p className="lead">{nb(lead)}</p>
        <form className="finder" action="/executori" role="search">
          <label htmlFor="cauta">Localitate sau nume</label>
          <div>
            <input id="cauta" name="q" type="search" placeholder="de exemplu Sovata" />
            <button type="submit" className="button">
              Caută
            </button>
          </div>
        </form>
        <p className="small">
          <Rich text={note} />
        </p>
      </div>
      <CourtMap
        courts={await getCourts()}
        link={(c) => `/executori?judecatorie=${c.slug}`}
        label="Alege judecătoria pe hartă"
      />
    </div>
  </section>
)

export const Executors: React.FC<{ note: string }> = async ({ note }) => {
  const { contact } = await getFooter()
  return (
    <Section>
      <ExecutorSearch executors={await getExecutors()} courts={await getCourts()} phone={contact.phones[0]!.number} />
      <p className="small source">
        <Rich text={note} />
      </p>
    </Section>
  )
}

export const Courts: React.FC<{ note: string }> = async ({ note }) => {
  const executors = await getExecutors()
  const courts = await getCourts()
  const rows = courts.map((c) => ({
    ...c,
    executors: executors.filter((e) => e.court === c.slug).map(({ name, slug }) => ({ name, slug })),
  }))
  return (
    <Section>
      <CourtMap courts={courts} link={(c) => `#${c.slug}`} label="Alege judecătoria pe hartă" />
      <CourtList courts={rows} />
      <p className="small source">
        <Rich text={note} />
      </p>
    </Section>
  )
}

/** One body of the Chamber, from content/board. */
export const Board: React.FC<Common & { group: string }> = async ({ group, ...rest }) => {
  const people = (await getBoard()).find((g) => g.key === group)?.people
  if (!people) throw new Error(`Unknown group "${group}" in content/board`)
  return (
    <Section {...rest}>
      <ul className="people">
        {people.map((p) => (
          <li key={p.name}>
            {p.photo ? (
              <Photo image={p.photo} sizes="80px" />
            ) : (
              <span className="people__blank" aria-hidden="true">
                {p.name
                  .split(' ')
                  .slice(0, 2)
                  .map((w) => w[0])}
              </span>
            )}
            <div>
              <h3>{nb(p.name)}</h3>
              <p className="people__role">{p.role}</p>
              <p>
                <Mail to={p.email} />
                {p.phone && (
                  <>
                    <br />
                    <a href={tel(p.phone)}>{nb(p.phone)}</a>
                  </>
                )}
              </p>
              {p.note && <p className="small">{p.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export const Gallery: React.FC<{ images: Img[]; caption: string }> = ({ images, caption }) => (
  <Section>
    <figure>
      <div className="gallery">
        {images.map((i, n) => (
          <Photo key={i.id} image={i} eager={n === 0} sizes={n ? '(min-width: 800px) 33vw, 100vw' : '(min-width: 800px) 66vw, 100vw'} />
        ))}
      </div>
      <figcaption>{nb(caption)}</figcaption>
    </figure>
  </Section>
)
