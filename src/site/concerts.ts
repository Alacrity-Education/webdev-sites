import fs from 'node:fs'
import path from 'node:path'

import pastEvents from '@content/past.json'

import { href, OFFICIAL, type Lang } from './routes'
import { t } from './strings'

type Text = {
  title: string
  performers: { role: string; names: string[] }[]
  program: string[]
  note?: string
  about: string[]
}
export type Group = 'simfonic' | 'cameral' | 'coral'
export type Concert = {
  id: string
  date: string
  time: string
  type: 'simfonic' | 'vocal' | 'cameral' | 'coral'
  /** Picture and poster on the official website, without folder prefix and ending. */
  banner: string
  poster: string
  tickets: string
  /** The concert's own page on the official website. */
  page: string
  ro: Text
  en: Text
}
/** What a list row needs; small enough to send to the browser. */
export type Row = {
  id: string
  iso: string
  month: string
  monthLabel: string
  day: string
  /** "joi, 7 ianuarie" / "Thursday, 7 January" */
  when: string
  /** The same with the year. */
  dateLabel: string
  time?: string
  group?: Group
  type?: string
  title: string
  people: string
  works: string
  banner: string
  href: string
  external?: boolean
  tickets?: string
}

const DIR = path.join(process.cwd(), 'content/concerts')
export const concerts: Concert[] = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) as Concert)
  .sort((a, b) => a.id.localeCompare(b.id))

/** Start time with the Romanian offset of that day (summer time ends the last Sunday of October). */
export const isoOf = (c: { date: string; time: string }) => {
  const [y, m, d] = c.date.split('-').map(Number)
  const lastSunday = (month: number) => 31 - new Date(Date.UTC(y, month - 1, 31)).getUTCDay()
  const summer = (m > 3 && m < 10) || (m === 3 && d >= lastSunday(3)) || (m === 10 && d < lastSunday(10))
  return `${c.date}T${c.time}:00${summer ? '+03:00' : '+02:00'}`
}

const fmt = (lang: Lang, date: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang === 'ro' ? 'ro-RO' : 'en-GB', { ...o, timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
export const longDate = (lang: Lang, date: string) => fmt(lang, date, { day: 'numeric', month: 'long', year: 'numeric' })
/** Weekday and date; `year: false` leaves the year out. */
export const onDay = (lang: Lang, date: string, year = true) =>
  `${fmt(lang, date, { weekday: 'long' })}, ${year ? longDate(lang, date) : fmt(lang, date, { day: 'numeric', month: 'long' })}`
const monthYear = (lang: Lang, date: string) => `${fmt(lang, date, { month: 'long' })} ${date.slice(0, 4)}`

const when = (lang: Lang, date: string) => ({
  month: date.slice(0, 7),
  monthLabel: monthYear(lang, date),
  day: String(Number(date.slice(8))),
  when: onDay(lang, date, false),
  dateLabel: onDay(lang, date),
})

export const toRow = (c: Concert, lang: Lang): Row => {
  const x = c[lang]
  const lead = x.performers.filter((p) => /^(Dirijor|Conductor|Soli?ști|Solist|Soloist)/.test(p.role) && !/corului|Choir/.test(p.role))
  const conductor = lead.length && /^(Dirijor|Conductor)$/.test(lead[0].role) ? lead[0] : null
  const rest = (lead.length ? lead.filter((p) => p !== conductor) : x.performers).flatMap((p) => p.names).map((n) => n.split(',')[0])
  // Several works are summed up by their composers; a single one is named in full.
  const composers = [...new Set(x.program.map((w) => w.match(/^([^:]{3,40}): /)?.[1] ?? (w.length < 40 ? w : '')).filter(Boolean))]
  return {
    id: c.id,
    iso: isoOf(c),
    ...when(lang, c.date),
    time: c.time,
    group: c.type === 'vocal' ? 'simfonic' : c.type,
    type: t(lang).types[c.type],
    title: x.title,
    people: [conductor && `${conductor.role} ${conductor.names[0]}`, ...rest].filter(Boolean).join(', '),
    works: composers.length > 1 ? composers.slice(0, 6).join(', ') + (composers.length > 6 ? '…' : '') : x.program.map((w) => w.replace(/^[^:]{3,40}: /, '')).join('; '),
    banner: c.banner,
    href: href('events', lang, c.id),
    tickets: c.tickets,
  }
}
export const rows = (lang: Lang) => concerts.map((c) => toRow(c, lang))

/** Concerts of December 2026, already over when the programme was read: cards that lead to the official pages. */
export const earlier = (lang: Lang): Row[] => pastEvents.map((p) => ({
  id: p.page,
  iso: isoOf({ date: p.date, time: '19:00' }),
  ...when(lang, p.date),
  title: p[lang],
  people: `${lang === 'ro' ? 'Dirijor' : 'Conductor'} ${p.people}`,
  works: '',
  banner: p.banner,
  href: `${OFFICIAL}/evenimente/${p.page}/`,
  external: true,
})).reverse()

/** The moment of this build. The browser then moves past concerts away by its own clock. */
export const BUILT_AT = Date.now()
/** The day the programme was read from the official site. Change it when content/concerts changes. */
export const READ_ON = '2026-12-22'
