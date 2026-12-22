import { performances, places, type Performance } from '@content/performances'
import { shows } from '@content/shows'
import type { Line } from '@/components/Dates'

import { dayMonth } from './dates'
import { href, type Lang } from './routes'

export const sectionName = { ro: { ro: 'Secția română', hu: 'Secția maghiară', both: 'Ambele secții' }, hu: { ro: 'Román tagozat', hu: 'Magyar tagozat', both: 'Mindkét tagozat' } }

/** The performances as lines of text for one language, newest first. */
export const linesOf = (lang: Lang, only: (p: Performance) => boolean = () => true): Line[] =>
  performances.filter(only).map((p) => {
    const show = shows.find((s) => s.slug === p.show)
    if (p.show && !show) throw new Error(`performances.ts: no show "${p.show}" (${p.date})`)
    return {
      key: p.date + p.section + (p.show ?? p.title!.ro),
      date: p.date,
      day: dayMonth(lang, p.date),
      year: p.date.slice(0, 4),
      title: show?.title ?? p.title![lang],
      titleLang: show && lang === 'ro' ? 'hu' : undefined,
      to: show && href('shows', lang, show.slug),
      place: [places[p.place][lang], p.time, p.note?.[lang]].filter(Boolean).join(', '),
      section: p.section,
      sectionName: sectionName[lang][p.section],
    }
  })
