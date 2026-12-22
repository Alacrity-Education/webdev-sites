import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getShows, plain } from './content'
import { href, LANGS, PAGES, T, type Lang, type PageKey } from './i18n'
import { DESCRIPTIONS } from './texts'
import { About, Archive, Contact, Festivals, Halls, Home, Info, Press, Programme, ShowPage, Shows, Team, Tickets } from './views'

const VIEWS: Record<PageKey, (p: { lang: Lang }) => Promise<React.ReactElement> | React.ReactElement> = {
  home: Home, about: About, halls: Halls, team: Team, info: Info, programme: Programme, shows: Shows,
  festivals: Festivals, archive: Archive, press: Press, tickets: Tickets, contact: Contact,
}
const TITLES: Record<PageKey, (l: Lang) => string | null> = {
  home: () => null,
  about: (l) => T[l].aboutTam,
  halls: (l) => T[l].halls,
  team: (l) => T[l].team,
  info: (l) => T[l].info,
  programme: (l) => T[l].monthly,
  shows: (l) => T[l].shows,
  festivals: (l) => T[l].festivals,
  archive: (l) => T[l].archive,
  press: (l) => T[l].press,
  tickets: (l) => T[l].tickets,
  contact: (l) => T[l].contact,
}
const find = async (lang: Lang, slug: string[] = []) => {
  const page = (Object.keys(PAGES) as PageKey[]).find((k) => PAGES[k][lang] === (slug[0] ?? ''))
  if (!page) return null
  if (!slug[1]) return { page }
  const show = (await getShows(page === 'archive')).find((s) => s.slug === slug[1])
  return show ? { page, show } : null
}

export const routes = async (lang: Lang) => {
  const pages = Object.values(PAGES).map((p) => ({ slug: p[lang] ? [p[lang]] : [] }))
  const shows = (await getShows(false)).map((s) => ({ slug: [PAGES.shows[lang], s.slug] }))
  const past = (await getShows(true)).map((s) => ({ slug: [PAGES.archive[lang], s.slug] }))
  return [...pages, ...shows, ...past]
}

export const routeMeta = async (lang: Lang, slug?: string[]): Promise<Metadata> => {
  const r = await find(lang, slug)
  if (!r) return {}
  const { page, show } = r
  const title = show ? plain(show.title[lang]) : TITLES[page](lang)
  const full = title ? `${title} | ${T[lang].name}` : T[lang].name
  const description = show ? `${plain(show.title[lang])}, ${plain(show.by[lang])}. ${T[lang].name}.` : DESCRIPTIONS[page][lang]
  return {
    title: full,
    description,
    alternates: {
      canonical: href(lang, page, show?.slug),
      languages: Object.fromEntries(LANGS.map((l) => [l, href(l, page, show?.slug)])),
    },
    openGraph: { title: full, description, url: href(lang, page, show?.slug), type: 'website', images: ['/images/share.jpg'] },
  }
}

export const render = async (lang: Lang, slug?: string[]) => {
  const r = await find(lang, slug)
  if (!r) notFound()
  if (r.show) return <ShowPage lang={lang} show={r.show} />
  const View = VIEWS[r.page]
  return <View lang={lang} />
}
