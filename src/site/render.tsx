import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { newsItems } from '@content/news'
import { shows } from '@content/shows'
import { Shell } from '@/components/Shell'
import { Association, Choreographers, History, Team } from '@/views/Ensemble'
import { Contact, Festivals, Gallery, Tickets, Videos } from '@/views/Others'
import { Home } from '@/views/Home'
import { News, NewsPage, Press } from '@/views/News'
import { Programme, ShowPage, Shows } from '@/views/Shows'

import { href, other, ROUTES, type Lang, type PageKey, type Text } from './routes'
import { t } from './strings'

/** Everything both language trees share: which paths exist, what they show, their title and description. */
const DESC: Record<PageKey, Text> = {
  home: { ro: 'Dans, muzică și port popular la Târgu Mureș din 1956. Două secții, română și maghiară: spectacole, bilete, noutăți.', hu: 'Tánc, zene és népviselet Marosvásárhelyen 1956 óta. Két tagozat, magyar és román: előadások, jegyek, hírek.' },
  history: { ro: 'Șaptezeci de ani de istorie: de la ansamblul de stat din 1956 la cele două secții de astăzi.', hu: 'Hetven év története: az 1956-ban alakult Állami Székely Népi Együttestől a mai két tagozatig.' },
  team: { ro: 'Conducerea, dansatorii, muzicienii și soliștii celor două secții ale ansamblului.', hu: 'Az együttes vezetősége, táncosai, zenészei és munkatársai.' },
  choreographers: { ro: 'Coregrafii care au lucrat cu secția maghiară și spectacolele create cu ansamblul.', hu: 'Az együttessel dolgozó koreográfusok és a velük készült műsorok.' },
  association: { ro: 'Asociația Pro Folk Dance, înființată în 2018, sprijină activitatea ansamblului.', hu: 'A 2018-ban alakult Pro Folk Dance Egyesület a Maros Művészegyüttes háttéregyesülete.' },
  shows: { ro: 'Repertoriul celor două secții: spectacole de folclor, teatru-dans și spectacole pentru copii.', hu: 'A két tagozat műsorai: táncszínház, folklórműsorok és mesejátékok.' },
  programme: { ro: 'Reprezentațiile anunțate și cele susținute în 2025 și 2026, la sediu și în turnee.', hu: 'A meghirdetett előadások, valamint a 2025-ös és 2026-os fellépések a Székházban és turnékon.' },
  festivals: { ro: '„Joc și cânt de pe la noi”, „Gyöngykoszorúk Gyöngye”, FolkForum și Ziua Internațională a Dansului.', hu: 'Gyöngykoszorúk Gyöngye, „Joc și cânt de pe la noi”, FolkForum és a tánc világnapja.' },
  tickets: { ro: 'Prețurile biletelor în stagiunea 2026–2027, cumpărare online, rezervări la telefon și închirierea sălii.', hu: 'Jegyárak a 2026–2027-es évadban, online vásárlás, telefonos helyfoglalás és terembérlés.' },
  news: { ro: 'Premiere, turnee, premii și festivaluri: noutățile ansamblului.', hu: 'Bemutatók, turnék, díjak és fesztiválok: az együttes hírei.' },
  press: { ro: 'Articole despre ansamblu apărute în presă.', hu: 'Az együttesről megjelent cikkek.' },
  gallery: { ro: 'Fotografii din spectacolele ansamblului.', hu: 'Fényképek az együttes előadásairól.' },
  video: { ro: 'Fragmente din spectacole și reportaje despre ansamblu.', hu: 'Előzetesek és riportok az együttesről.' },
  contact: { ro: 'Adresa, telefoanele și e-mailurile ansamblului, anunțuri și informații de interes public.', hu: 'Az együttes címe, telefonszámai és e-mail-címei, hirdetmények és közérdekű információk.' },
}

const VIEWS: Record<PageKey, (lang: Lang) => ReactNode> = {
  home: (l) => <Home lang={l} />,
  history: (l) => <History lang={l} />,
  team: (l) => <Team lang={l} />,
  choreographers: (l) => <Choreographers lang={l} />,
  association: (l) => <Association lang={l} />,
  shows: (l) => <Shows lang={l} />,
  programme: (l) => <Programme lang={l} />,
  festivals: (l) => <Festivals lang={l} />,
  tickets: (l) => <Tickets lang={l} />,
  news: (l) => <News lang={l} />,
  press: (l) => <Press lang={l} />,
  gallery: (l) => <Gallery lang={l} />,
  video: (l) => <Videos lang={l} />,
  contact: (l) => <Contact lang={l} />,
}

const resolve = (lang: Lang, segments: string[]) => {
  const path = segments.join('/')
  for (const [key, v] of Object.entries(ROUTES)) if (v[lang] === path) return { page: key as PageKey }
  const [root, id] = segments
  const show = root === ROUTES.shows[lang] ? shows.find((s) => s.slug === id) : undefined
  if (show) return { page: 'shows' as PageKey, id, show }
  const item = root === ROUTES.news[lang] ? newsItems.find((n) => n.slug === id) : undefined
  if (item) return { page: 'news' as PageKey, id, item }
  return null
}

type Args = { params: Promise<{ path?: string[] }> }

export const pagesOf = (lang: Lang) => {
  const params = () => [
    ...Object.values(ROUTES).map((r) => ({ path: r[lang] ? r[lang].split('/') : [] })),
    ...shows.map((s) => ({ path: [ROUTES.shows[lang], s.slug] })),
    ...newsItems.map((n) => ({ path: [ROUTES.news[lang], n.slug] })),
  ]

  const metadata = async ({ params }: Args): Promise<Metadata> => {
    const r = resolve(lang, (await params).path ?? [])
    if (!r) return {}
    const s = t(lang)
    const name = r.show?.title ?? r.item?.title[lang] ?? s.nav[r.page]
    const title = r.page === 'home' ? `${s.site}${lang === 'ro' ? ', Târgu Mureș' : ', Marosvásárhely'}` : `${name} | ${s.short}`
    const description = r.show?.lead[lang] ?? r.item?.body[lang][0] ?? DESC[r.page][lang]
    const url = href(r.page, lang, r.id)
    return {
      title,
      description,
      robots: { index: false, follow: false },
      alternates: { canonical: url, languages: { [lang]: url, [other(lang)]: href(r.page, other(lang), r.id) } },
      openGraph: { title, description, url, siteName: s.site, locale: lang === 'ro' ? 'ro_RO' : 'hu_HU', images: ['/brand/og.jpg'] },
    }
  }

  const Page = async ({ params }: Args) => {
    const r = resolve(lang, (await params).path ?? [])
    if (!r) notFound()
    return (
      <Shell lang={lang} page={r.page} id={r.id}>
        {r.show ? <ShowPage lang={lang} show={r.show} /> : r.item ? <NewsPage lang={lang} item={r.item} /> : VIEWS[r.page](lang)}
      </Shell>
    )
  }
  return { params, metadata, Page }
}
