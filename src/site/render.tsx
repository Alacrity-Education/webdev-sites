import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { routeOf, Shell } from '@/components/Shell'
import { About, Conductors, Ensemble } from '@/views/About'
import { Concert } from '@/views/Concert'
import { Concerts } from '@/views/Concerts'
import { Home } from '@/views/Home'
import { News } from '@/views/News'
import { Contact, Education, Festivals, Gallery, PublicInfo } from '@/views/Others'
import { Tickets } from '@/views/Tickets'

import { concerts, hallOf, longDate, weekday } from './concerts'
import { href, other, ROUTES, type Lang, type PageKey } from './routes'
import { atTime, t } from './strings'

/** Everything both language trees share: which paths exist, what they show, their title and description. */
const DESC: Record<Lang, Record<PageKey, string>> = {
  ro: {
    home: 'Programul concertelor, bilete și informații pentru public. Orchestra Simfonică, Corul Mixt și Cvartetul „Tiberius”, la Palatul Culturii din Târgu Mureș.',
    concerts: 'Calendarul concertelor din decembrie 2026 și ianuarie 2027 și arhiva stagiunii 2026–2027.',
    tickets: 'Prețurile biletelor pentru stagiunea 2026–2027, programul casei de bilete, reduceri, reguli de acces și adresa.',
    about: 'Istoria Filarmonicii de Stat Târgu Mureș, înființată în 1950, și sediul ei, Palatul Culturii.',
    orchestra: 'Orchestra Simfonică a Filarmonicii: istorie, turnee și componența în stagiunea 2026–2027.',
    choir: 'Corul Mixt al Filarmonicii, înființat în 1956: istorie, repertoriu și componență.',
    quartet: 'Cvartetul de coarde „Tiberius”, cvartet de stat al Filarmonicii din 2008.',
    conductors: 'Shinya Ozaki, dirijor permanent din 1994, și Anton Shaburov, principal dirijor invitat.',
    festivals: 'Zilele Muzicale Târgumureșene, Festivalul „Constantin Silvestri”, Musica Sacra și celelalte festivaluri ale Filarmonicii.',
    education: 'Concerte lecție și educative pentru elevi, în română și în maghiară.',
    gallery: 'Fotografii de la concerte și din Palatul Culturii, video și discografie.',
    news: 'Anunțuri și noutăți din stagiunea 2026–2027.',
    contact: 'Adresa, telefoanele și adresele de e-mail ale Filarmonicii de Stat Târgu Mureș.',
    publicInfo: 'Legături către documentele oficiale: Legea nr. 544/2001, buget, achiziții, carieră, integritate.',
  },
  hu: {
    home: 'Hangversenyműsor, jegyek és közönséginformációk. Szimfonikus Zenekar, Vegyeskar és „Tiberius” Vonósnégyes a marosvásárhelyi Kultúrpalotában.',
    concerts: 'A 2026. decemberi és 2027. januári hangversenyek naptára és az évad archívuma.',
    tickets: 'Jegyárak a 2026–2027-es évadra, a jegyiroda nyitvatartása, kedvezmények és megközelítés.',
    about: 'A Marosvásárhelyi Állami Filharmónia története és székhelye, a Kultúrpalota.',
    orchestra: 'A Filharmónia Szimfonikus Zenekara: történet, vendégszereplések és névsor.',
    choir: 'A Filharmónia 1956-ban alakult Vegyeskara: történet, repertoár és névsor.',
    quartet: 'A „Tiberius” Vonósnégyes, 2008-tól a Filharmónia vonósnégyese.',
    conductors: 'Shinya Ozaki állandó karmester és Anton Shaburov fő vendégkarmester.',
    festivals: 'Marosvásárhelyi Zenei Napok, „Constantin Silvestri” Fesztivál, Musica Sacra és a Filharmónia többi fesztiválja.',
    education: 'Lecke- és nevelőhangversenyek iskolásoknak, román és magyar nyelven.',
    gallery: 'Fényképek hangversenyekről és a Kultúrpalotáról, videók és diszkográfia.',
    news: 'Hírek és közlemények a 2026–2027-es évadból.',
    contact: 'A Marosvásárhelyi Állami Filharmónia címe, telefonszámai és e-mail-címei.',
    publicInfo: 'Hivatalos dokumentumok: 544/2001-es törvény, költségvetés, közbeszerzések, állások, integritás.',
  },
}

const VIEWS: Record<PageKey, (lang: Lang) => ReactNode> = {
  home: (l) => <Home lang={l} />,
  concerts: (l) => <Concerts lang={l} />,
  tickets: (l) => <Tickets lang={l} />,
  about: (l) => <About lang={l} />,
  orchestra: (l) => <Ensemble lang={l} page="orchestra" />,
  choir: (l) => <Ensemble lang={l} page="choir" />,
  quartet: (l) => <Ensemble lang={l} page="quartet" />,
  conductors: (l) => <Conductors lang={l} />,
  festivals: (l) => <Festivals lang={l} />,
  education: (l) => <Education lang={l} />,
  gallery: (l) => <Gallery lang={l} />,
  news: (l) => <News lang={l} />,
  contact: (l) => <Contact lang={l} />,
  publicInfo: (l) => <PublicInfo lang={l} />,
}

type Args = { params: Promise<{ path?: string[] }> }

export const pagesOf = (lang: Lang) => {
  const params = () => [
    ...Object.values(ROUTES).map((r) => ({ path: r[lang] ? r[lang].split('/') : [] })),
    ...concerts.map((c) => ({ path: [ROUTES.concerts[lang], c.id] })),
  ]

  const metadata = async ({ params }: Args): Promise<Metadata> => {
    const r = routeOf(lang, (await params).path ?? [])
    if (!r) return {}
    const c = r.id && concerts.find((k) => k.id === r.id)
    const s = t(lang)
    const name = c ? `${c[lang].title}, ${longDate(lang, c.date)}${c.type === "educativ" ? `, ${atTime(lang, c.time)}` : ""}` : s.nav[r.page]
    const title = r.page === 'home' ? `${s.site}: ${lang === 'ro' ? 'concerte și bilete' : 'hangversenyek és jegyek'}` : `${name} | ${s.site}`
    const description = c
      ? `${c[lang].title}: ${weekday(lang, c.date)}, ${longDate(lang, c.date)}, ${atTime(lang, c.time)}, ${hallOf(c, lang).replace(/^A (?=Kult)/, 'a ')}.${c.status ? ` ${s.cancelled}.` : ''}`
      : DESC[lang][r.page]
    return {
      title,
      description,
      robots: { index: false, follow: false },
      alternates: {
        canonical: href(r.page, lang, r.id),
        languages: { [lang]: href(r.page, lang, r.id), [other(lang)]: href(r.page, other(lang), r.id) },
      },
      openGraph: { title, description, url: href(r.page, lang, r.id), siteName: s.site, locale: lang === 'ro' ? 'ro_RO' : 'hu_HU', images: ['/brand/og.jpg'] },
    }
  }

  const Page = async ({ params }: Args) => {
    const r = routeOf(lang, (await params).path ?? [])
    const c = r?.id ? concerts.find((k) => k.id === r.id) : undefined
    if (!r || (r.id && !c)) notFound()
    return <Shell lang={lang} page={r.page} id={r.id}>{c ? <Concert c={c} lang={lang} /> : VIEWS[r.page](lang)}</Shell>
  }
  return { params, metadata, Page }
}
