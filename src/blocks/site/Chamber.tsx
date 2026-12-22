import React from 'react'

import { type County, getBoard, getCourts, getExecutors, getFooter } from '@/components/site/content'
import { CourtList } from '@/components/site/CourtList'
import { CourtMap } from '@/components/site/CourtMap'
import { ExecutorSearch } from '@/components/site/ExecutorSearch'
import { nb, Rich, Section, Warning, type Common } from '@/components/site/ui'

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
            <input id="cauta" name="q" type="search" placeholder="de exemplu Mioveni" />
            <button type="submit" className="button">
              Caută
            </button>
          </div>
        </form>
        <p className="home-hero__note">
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

/** The Chamber's list. With `county`, only that county's bailiffs. */
export const Executors: React.FC<{ note: string; warning: string; county?: County }> = async ({
  note,
  warning,
  county,
}) => {
  const { contact } = await getFooter()
  const courts = (await getCourts()).filter((c) => !county || c.county === county)
  const slugs = courts.map((c) => c.slug)
  const executors = (await getExecutors()).filter((e) => e.courts.some((s) => slugs.includes(s)))
  return (
    <Section>
      <Warning text={warning} />
      <ExecutorSearch executors={executors} courts={courts} phone={contact.phones[0]!.number} />
      <p className="small source">
        <Rich text={note} />
      </p>
    </Section>
  )
}

export const Courts: React.FC<{ note: string; warning: string }> = async ({ note, warning }) => {
  const all = await getExecutors()
  const courts = await getCourts()
  const at = (court: string, status: (s?: string) => boolean) =>
    all.filter((e) => status(e.status) && e.courts.includes(court)).map(({ name, slug }) => ({ name, slug }))
  const rows = courts.map((c) => ({
    ...c,
    executors: at(c.slug, (s) => !s),
    suspended: at(c.slug, (s) => s === 'Suspendat'),
  }))
  return (
    <Section>
      <CourtMap courts={courts} link={(c) => `#${c.slug}`} label="Alege judecătoria pe hartă" />
      <Warning text={warning} />
      <CourtList courts={rows} />
      <p className="small source">
        <Rich text={note} />
      </p>
    </Section>
  )
}

/** One body of the Chamber, from content/board. */
export const Board: React.FC<Common & { group: string; warning?: string }> = async ({ group, warning, ...rest }) => {
  const people = (await getBoard()).find((g) => g.key === group)?.people
  if (!people) throw new Error(`Unknown group "${group}" in content/board`)
  return (
    <Section {...rest}>
      <Warning text={warning} />
      <ul className="people">
        {people.map((p) => (
          <li key={p.name}>
            <h3>{nb(p.name)}</h3>
            <p className="people__role">{p.role}</p>
            {p.note && <p className="small">{nb(p.note)}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
