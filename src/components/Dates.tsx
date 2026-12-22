'use client'
import { useEffect, useState } from 'react'

import { today } from '@/site/dates'

/** One line of the programme, already in the page's language. */
export type Line = { key: string; date: string; day: string; year: string; title: string; titleLang?: string; to?: string; place: string; section: string; sectionName: string }

const Row = ({ line }: { line: Line }) => (
  <li>
    <span className="date">{line.day}</span>
    <span>
      <strong lang={line.titleLang}>{line.to ? <a href={line.to}>{line.title}</a> : line.title}</strong>
      <span className="row-place">{line.place}</span>
    </span>
    <span className="row-section">{line.sectionName}</span>
  </li>
)

/** Build day in the exported page, then the visitor's own day, in Romanian time. */
const useToday = (built: string) => {
  const [day, setDay] = useState(built)
  useEffect(() => setDay(today()), [])
  return day
}

export function Upcoming({ lines, built, none }: { lines: Line[]; built: string; none: string }) {
  const day = useToday(built)
  const next = lines.filter((l) => l.date >= day).reverse()
  return next.length ? <ul className="rows">{next.map((l) => <Row key={l.key} line={l} />)}</ul> : <p className="note">{none}</p>
}

/** The past programme starts with its latest lines; a button shows the rest. */
const FIRST = 15

export function Past({ lines, built, filters, label, more }: { lines: Line[]; built: string; filters: [string, string][]; label: string; more: string }) {
  const day = useToday(built)
  const [section, setSection] = useState('')
  const [all, setAll] = useState(false)
  const found = lines.filter((l) => l.date < day && (!section || l.section === section || l.section === 'both'))
  const shown = all ? found : found.slice(0, FIRST)
  const years = [...new Set(shown.map((l) => l.year))]
  return (
    <>
      <div className="filters" role="group" aria-label={label}>
        {filters.map(([value, name]) => (
          <button key={value} type="button" aria-pressed={section === value} onClick={() => setSection(value)}>{name}</button>
        ))}
      </div>
      {years.map((y) => (
        <section key={y} className="year">
          <h3>{y}</h3>
          <ul className="rows">{shown.filter((l) => l.year === y).map((l) => <Row key={l.key} line={l} />)}</ul>
        </section>
      ))}
      {found.length > shown.length && <p className="actions"><button type="button" className="btn btn-second" onClick={() => setAll(true)}>{more} ({found.length - shown.length})</button></p>}
    </>
  )
}
