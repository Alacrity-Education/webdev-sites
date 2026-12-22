import fs from 'node:fs'
import path from 'node:path'

import { href, type Lang } from './routes'
import { t } from './strings'

type Text = {
  title: string
  performers: { role?: string; names: string[] }[]
  program: string[]
  context?: string[]
  note?: string
  about?: string
}
export type ConcertType =
  | 'simfonic' | 'vocal' | 'opera' | 'cameral' | 'recital' | 'coral' | 'educativ' | 'eveniment'
export type Concert = {
  id: string
  date: string
  time: string
  type: ConcertType
  hall: 'mare' | 'mica' | 'alt'
  venue?: Record<Lang, string>
  status?: 'cancelled'
  programPdf?: string
  poster?: string
  festival?: string
  priceLei?: string
  onSale?: boolean
  ro: Text
  hu: Text
}
/** What a list row needs; small enough to send to the browser. */
export type Row = {
  id: string
  iso: string
  month: string
  /** "decembrie 2026" / "2026. december" */
  monthLabel: string
  monthName: string
  day: string
  /** "miercuri, 23 decembrie" / "december 23., szerda" */
  when: string
  /** The same with the year. */
  dateLabel: string
  time: string
  group: Group
  type: string
  title: string
  hall: string
  people: string
  works: string
  note?: string
  cancelled: boolean
  onSale: boolean
  priceLei?: string
  poster?: string
  href: string
}
export type Group = 'simfonic' | 'cameral' | 'coral' | 'educativ'

export const GROUP: Record<ConcertType, Group> = {
  simfonic: 'simfonic', vocal: 'simfonic', opera: 'simfonic', eveniment: 'simfonic',
  cameral: 'cameral', recital: 'cameral', coral: 'coral', educativ: 'educativ',
}

const DIR = path.join(process.cwd(), 'content/concerts')
export const concerts: Concert[] = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) as Concert)
  .sort((a, b) => a.id.localeCompare(b.id))

/** Start time with the Romanian offset of that day (summer time ends the last Sunday of October). */
export const isoOf = (c: Pick<Concert, 'date' | 'time'>) => {
  const [y, m, d] = c.date.split('-').map(Number)
  const lastSunday = (month: number) => 31 - new Date(Date.UTC(y, month - 1, 31)).getUTCDay()
  const summer =
    (m > 3 && m < 10) || (m === 3 && d >= lastSunday(3)) || (m === 10 && d < lastSunday(10))
  return `${c.date}T${c.time}:00${summer ? '+03:00' : '+02:00'}`
}

const fmt = (lang: Lang, date: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang === 'ro' ? 'ro-RO' : 'hu-HU', { ...o, timeZone: 'UTC' }).format(
    new Date(`${date}T12:00:00Z`),
  )
export const longDate = (lang: Lang, date: string) =>
  fmt(lang, date, { day: 'numeric', month: 'long', year: 'numeric' })
export const weekday = (lang: Lang, date: string) => fmt(lang, date, { weekday: 'long' })
/** Weekday and date in the order of the language. */
export const onDay = (lang: Lang, date: string, label: string) =>
  lang === 'ro' ? `${weekday(lang, date)}, ${label}` : `${label}, ${weekday(lang, date)}`
export const monthYear = (lang: Lang, date: string) => lang === 'ro' ? `${monthName(lang, date)} ${date.slice(0, 4)}` : `${date.slice(0, 4)}. ${monthName(lang, date)}`
export const monthName = (lang: Lang, date: string) => fmt(lang, date, { month: 'long' })

export const hallOf = (c: Concert, lang: Lang) =>
  c.hall === 'alt' ? c.venue![lang] : c.hall === 'mare' ? t(lang).hallBig : t(lang).hallSmall

export const toRow = (c: Concert, lang: Lang): Row => {
  const x = c[lang]
  const lead = x.performers.filter((p) => /^(Dirijor|Soli|Vezényel|Szóli|Moder)/.test(p.role ?? ''))
  const names = (lead.length ? lead : x.performers).flatMap((p) => p.names)
  // Names only: the instrument or country after a comma or bracket is on the concert's own page.
  const people = names.slice(0, 5).map((n) => n.split(/,| \(/)[0].trim())
  // One work is named in full; a longer programme is summed up by its composers.
  const composers = [
    ...new Set(
      x.program
        .map((w) => w.match(/^([^:]{3,40}): /)?.[1])
        .filter((n): n is string => !!n && !/^(Colind|Hagyomány|Román kar|Și alte|És más)/.test(n)),
    ),
  ]
  const works =
    x.program.length > 1 && composers.length
      ? composers.slice(0, 5).join(', ') + (composers.length > 5 ? '…' : '')
      : (x.program[0] ?? '')
  return {
    id: c.id,
    iso: isoOf(c),
    month: c.date.slice(0, 7),
    monthLabel: monthYear(lang, c.date),
    monthName: monthName(lang, c.date),
    day: String(Number(c.date.slice(8))),
    when: onDay(lang, c.date, fmt(lang, c.date, { day: 'numeric', month: 'long' })),
    dateLabel: onDay(lang, c.date, longDate(lang, c.date)),
    time: c.time,
    group: GROUP[c.type],
    type: t(lang).types[c.type],
    title: x.title,
    hall: hallOf(c, lang),
    people: people.join(', ') + (names.length > 5 ? '…' : ''),
    works,
    note: x.note,
    cancelled: c.status === 'cancelled',
    onSale: !!c.onSale,
    priceLei: c.priceLei,
    poster: c.poster,
    href: href('concerts', lang, c.id),
  }
}
export const rows = (lang: Lang) => concerts.map((c) => toRow(c, lang))

/** The moment of this build. The browser then moves past concerts away by its own clock. */
export const BUILT_AT = Date.now()
