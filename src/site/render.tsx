import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'
import { Careers, Conductors, History, People } from '@/views/About'
import { Event, Events } from '@/views/Events'
import { Home } from '@/views/Home'
import { News } from '@/views/News'
import { Contact, Education, Hire, Info, Projects } from '@/views/Others'
import { Tickets } from '@/views/Tickets'

import { concerts, longDate, onDay } from './concerts'
import { href, other, routeOf, ROUTES, type Lang, type PageKey } from './routes'
import { atTime, t } from './strings'

/** Everything both language trees share: which paths exist, what they show, their title and description. */
const DESC: Record<Lang, Record<PageKey, string>> = {
  ro: {
    home: 'Concerte simfonice, vocal-simfonice și camerale la Palatul Cultural din Arad: program, bilete, artiști și istorie.',
    events: 'Concertele Filarmonicii Arad din ianuarie și februarie 2027, cu program, interpreți și bilete.',
    tickets: 'Prețurile biletelor și abonamentelor, reduceri, orarul casieriei și harta sălii Filarmonicii Arad.',
    history: 'Istoria muzicii la Arad, de la primul conservator, în 1833, până la orga de concert din 2019.',
    orchestra: 'Artiștii din Orchestra Simfonică a Filarmonicii Arad, pe partide.',
    choir: 'Artiștii lirici din Corul academic al Filarmonicii Arad.',
    management: 'Conducerea și personalul administrativ al Filarmonicii Arad.',
    conductors: 'Cristian Neagu, Robert Daniel Rădoiaș și Hermann Szabolcs, dirijorii Filarmonicii Arad.',
    careers: 'Anunțuri de angajare, audiții și examene la Filarmonica Arad.',
    news: 'Anunțurile și articolele publicate de Filarmonica Arad.',
    projects: 'Festivalul internațional „Iubiți muzica românească!” și celelalte proiecte culturale ale Filarmonicii Arad.',
    education: 'Concerte pentru familie, concerte educative pentru elevi și sprijin pentru tinerii artiști la Filarmonica Arad.',
    info: 'Informații de interes public: anunțuri, regulamente, achiziții, buget și declarații.',
    hire: 'Cum rezervați sala de concerte sau foyerul Palatului Cultural din Arad.',
    contact: 'Adresa, telefoanele și adresele de e-mail ale Filarmonicii Arad.',
  },
  en: {
    home: 'Symphonic, choral-symphonic and chamber concerts at the Palace of Culture in Arad, Romania: programme, tickets, musicians and history.',
    events: 'Concerts of the Arad Philharmonic in January and February 2027, with programmes, performers and tickets.',
    tickets: 'Ticket and subscription prices, reductions, box office hours and the seating plan of the Arad Philharmonic.',
    history: 'Music in Arad, from the first conservatory in 1833 to the concert organ of 2019.',
    orchestra: 'The musicians of the Arad Philharmonic’s symphony orchestra, by section.',
    choir: 'The singers of the Arad Philharmonic’s academic choir.',
    management: 'Management and administrative staff of the Arad Philharmonic.',
    conductors: 'Cristian Neagu, Robert Daniel Rădoiaș and Hermann Szabolcs, conductors of the Arad Philharmonic.',
    careers: 'Recruitment notices, auditions and exams at the Arad Philharmonic.',
    news: 'Notices and articles published by the Arad Philharmonic.',
    projects: 'The international festival “Iubiți muzica românească!” and other cultural projects of the Arad Philharmonic.',
    education: 'Family concerts, educational concerts for students and support for young artists at the Arad Philharmonic.',
    info: 'Public information: notices, regulations, procurement, budget and declarations.',
    hire: 'How to book the concert hall or the foyer of the Palace of Culture in Arad.',
    contact: 'Address, phone numbers and e-mail addresses of the Arad Philharmonic.',
  },
}

const VIEWS: Record<PageKey, (lang: Lang) => ReactNode> = {
  home: (l) => <Home lang={l} />,
  events: (l) => <Events lang={l} />,
  tickets: (l) => <Tickets lang={l} />,
  history: (l) => <History lang={l} />,
  orchestra: (l) => <People lang={l} page="orchestra" />,
  choir: (l) => <People lang={l} page="choir" />,
  management: (l) => <People lang={l} page="management" />,
  conductors: (l) => <Conductors lang={l} />,
  careers: (l) => <Careers lang={l} />,
  news: (l) => <News lang={l} />,
  projects: (l) => <Projects lang={l} />,
  education: (l) => <Education lang={l} />,
  info: (l) => <Info lang={l} />,
  hire: (l) => <Hire lang={l} />,
  contact: (l) => <Contact lang={l} />,
}

type Args = { params: Promise<{ path?: string[] }> }

export const pagesOf = (lang: Lang) => {
  const params = () => [
    ...Object.values(ROUTES).map((r) => ({ path: r[lang] ? r[lang].split('/') : [] })),
    ...concerts.map((c) => ({ path: [ROUTES.events[lang], c.id] })),
  ]

  const metadata = async ({ params }: Args): Promise<Metadata> => {
    const r = routeOf(lang, (await params).path ?? [])
    if (!r) return {}
    const c = r.id && concerts.find((k) => k.id === r.id)
    const s = t(lang)
    const title = r.page === 'home'
      ? `${s.site}: ${lang === 'ro' ? 'concerte și bilete' : 'concerts and tickets'}`
      : `${c ? `${c[lang].title}, ${longDate(lang, c.date)}` : s.nav[r.page]} | ${s.site}`
    const description = c ? `${c[lang].title}: ${onDay(lang, c.date)}, ${atTime(lang, c.time)}, ${s.hall}.` : DESC[lang][r.page]
    return {
      title,
      description,
      robots: { index: false, follow: false },
      alternates: {
        canonical: href(r.page, lang, r.id),
        languages: { [lang]: href(r.page, lang, r.id), [other(lang)]: href(r.page, other(lang), r.id) },
      },
      openGraph: { title, description, url: href(r.page, lang, r.id), siteName: s.site, locale: lang === 'ro' ? 'ro_RO' : 'en_GB', images: ['/images/og.jpg'] },
    }
  }

  const Page = async ({ params }: Args) => {
    const r = routeOf(lang, (await params).path ?? [])
    const c = r?.id ? concerts.find((k) => k.id === r.id) : undefined
    if (!r || (r.id && !c)) notFound()
    return <Shell lang={lang} page={r.page} id={r.id}>{c ? <Event c={c} lang={lang} /> : VIEWS[r.page](lang)}</Shell>
  }
  return { params, metadata, Page }
}
