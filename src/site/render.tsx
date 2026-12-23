import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { fullName, vehicles } from '@content/vehicles'
import { Shell } from '@/components/Shell'
import { Contact } from '@/views/Contact'
import { Home } from '@/views/Home'
import { Body, Electrics, Itp, Mechanics, Service, Tyres } from '@/views/Service'
import { Accessories, Credit, Gear, Offroad, Parts } from '@/views/Shop'
import { Detail, List } from '@/views/Vehicles'

import { shareImage } from './document'
import { DESC, NAMES } from './names'
import { href, other, pick, ROUTES, type Lang, type PageKey } from './routes'

/** Everything both language trees share: which paths exist, what they show, their title and description. */
const VIEWS: Record<PageKey, (lang: Lang) => ReactNode> = {
  home: (l) => <Home lang={l} />,
  service: (l) => <Service lang={l} />,
  mechanics: (l) => <Mechanics lang={l} />,
  electrics: (l) => <Electrics lang={l} />,
  body: (l) => <Body lang={l} />,
  itp: (l) => <Itp lang={l} />,
  tyres: (l) => <Tyres lang={l} />,
  parts: (l) => <Parts lang={l} />,
  accessories: (l) => <Accessories lang={l} />,
  offroad: (l) => <Offroad lang={l} />,
  atv: (l) => <List lang={l} cat="atv" />,
  utv: (l) => <List lang={l} cat="utv" />,
  moto: (l) => <List lang={l} cat="moto" />,
  xtv: (l) => <List lang={l} cat="xtv" />,
  gear: (l) => <Gear lang={l} />,
  credit: (l) => <Credit lang={l} />,
  contact: (l) => <Contact lang={l} />,
}

const resolve = (lang: Lang, segments: string[]) => {
  const path = segments.join('/')
  for (const [key, v] of Object.entries(ROUTES)) if (v[lang] === path) return { page: key as PageKey }
  const v = vehicles.find((c) => `${ROUTES[c.cat][lang]}/${c.slug}` === path)
  return v ? { page: v.cat as PageKey, id: v.slug, v } : null
}

type Args = { params: Promise<{ path?: string[] }> }

export const pagesOf = (lang: Lang) => {
  const x = pick(lang)
  const params = () => [
    ...Object.values(ROUTES).map((r) => ({ path: r[lang] ? r[lang].split('/') : [] })),
    ...vehicles.map((v) => ({ path: [...ROUTES[v.cat][lang].split('/'), v.slug] })),
  ]

  const metadata = async ({ params }: Args): Promise<Metadata> => {
    const r = resolve(lang, (await params).path ?? [])
    if (!r) return {}
    const version = r.v?.prices.length === 1 && r.v.prices[0]!.v ? `, ${r.v.prices[0]!.v}` : ''
    const name = r.v ? fullName(r.v) + version : NAMES[r.page][lang]
    const title = r.page === 'home' && !r.v ? x('Autosport, service auto în Miercurea-Ciuc', 'Autosport, autószerviz Csíkszeredában') : `${name} | Autosport`
    const description = r.v ? x(`${name}: date tehnice și prețul publicat de Autosport, Miercurea-Ciuc.`, `${name}: műszaki adatok és az Autosport (Csíkszereda) által közzétett ár.`) : DESC[r.page][lang]
    const url = href(r.page, lang, r.id)
    return {
      title,
      description,
      robots: { index: false, follow: false },
      alternates: { canonical: url, languages: { [lang]: url, [other(lang)]: href(r.page, other(lang), r.id) } },
      openGraph: { title, description, url, siteName: 'Autosport', locale: lang === 'ro' ? 'ro_RO' : 'hu_HU', images: [shareImage(lang)] },
    }
  }

  const Page = async ({ params }: Args) => {
    const r = resolve(lang, (await params).path ?? [])
    if (!r) notFound()
    return <Shell lang={lang} page={r.page} id={r.id}>{r.v ? <Detail lang={lang} v={r.v} /> : VIEWS[r.page](lang)}</Shell>
  }
  return { params, metadata, Page }
}
