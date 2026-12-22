import React from 'react'
import { getPhoto, getShows, type Show } from './content'
import { ADDRESS, BOOKING, DESK, ENTERTIX, EVENTS, MAP, OFFICIAL, PLACES, PLANS, PROGRAMME_PDF, READ, RELEASE_EVA, RELEASE_PETER, REPORT_2022, REPORT_2023, SOCIAL, TEAM, TEATRUVR, type Event } from './facts'
import { dayAndMonth, duration, formatDate, formatDays, GENRES, href, keep, monthYear, ROLES, T, weekday, type Lang } from './i18n'
import { Cards, Docs, Ext, PageHead, Poster, Section, Todo } from './parts'
import { Pic } from './Pic'
import { ABOUT, FESTIVALS } from './texts'

type P = { lang: Lang }
const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** Checked on READ: nothing on the official website was dated later. */
const NoneAhead = ({ lang }: P) => {
  const d = formatDate(lang, READ)
  return (
    <div className="notice">
      <p>
        <strong>
          {{ ro: 'Niciun spectacol viitor publicat', en: 'No upcoming performance published', hu: 'Nincs meghirdetett következő előadás' }[lang]}
        </strong>
      </p>
      <p>
        {
          {
            ro: `Verificat pe ${d}: pe site-\u2060ul teatrului nu era publicat niciun program lunar (PDF) mai nou decât cel din noiembrie 2026, iar ultima reprezentație anunțată era cea din 18 decembrie 2026.`,
            en: `Checked on ${d}: the theatre’s website had no monthly programme (PDF) newer than November 2026, and the last performance announced was on 18 December 2026.`,
            hu: `Ellenőrizve: ${d} A színház honlapján nem volt a 2026. novemberinél újabb havi program (PDF); az utolsó meghirdetett előadás dátuma 2026. december 18. volt.`,
          }[lang]
        }
      </p>
    </div>
  )
}
const pdfLabel = (lang: Lang) =>
  ({
    ro: 'Programul din noiembrie 2026 (PDF, 9,5 MB)',
    en: 'November 2026 programme (PDF, 9.5 MB, in Romanian)',
    hu: '2026. novemberi program (PDF, 9,5 MB, román nyelven)',
  })[lang]

const Rows = ({ lang, events, shows, level = 3 }: P & { events: Event[]; shows: Show[]; level?: 3 }) => {
  const H = `h${level}` as 'h3'
  return (
    <ol className="rows">
      {events.map((e) => {
        const show = shows.find((s) => s.slug === e.slug)
        return (
          <li key={e.date + e.time}>
            <p className="day">
              <strong>{Number(e.date.slice(8))}{e.until && `–${Number(e.until.slice(8))}`}</strong>
              <span>
                {e.until ? '' : capital(weekday(lang, e.date))}
                {!e.until && <br />}
                {!e.until && e.time}
              </span>
            </p>
            <div className="what">
              <H>{show ? <a href={href(lang, 'shows', show.slug)}>{show.title[lang]}</a> : e.title![lang]}</H>
              <p>{show ? show.by[lang] : e.by?.[lang]}</p>
            </div>
            <p className="place">{PLACES[e.place][lang]}</p>
          </li>
        )
      })}
    </ol>
  )
}

export async function Home({ lang }: P) {
  const t = T[lang]
  const shows = await getShows(false)
  const last = EVENTS.filter((e) => e.date >= '2026-12-01')
  const x = {
    ro: {
      welcome: 'Bun venit pe site-ul Teatrului „Andrei Mureșanu”, căruia prietenii îi spun scurt TAM: un spațiu în care cultura prinde viață prin spectacole ce îmbină tradiția și inovația.',
      drawing: 'Clădirea teatrului, cu fațada din lamele colorate (desen simplificat după schițele publicate de teatru)',
      lately: 'Anunțate pentru decembrie 2026', all: 'Toată toamna 2026', allShows: 'Toate cele 20 de spectacole', newest: 'Cele mai noi premiere', others: 'Tot în repertoriu',
      book: 'Rezervări la telefon', online: 'Bilete online', onlineText: 'Programul din noiembrie 2026 trimite la platforma Entertix.', find: 'Unde suntem', more: 'Bilete și rezervări', how: 'Contact și hartă',
      about: 'Înființat în 1987, TAM este singurul teatru de limbă română din regiunea Harghita-Covasna și singurul din regiune care produce spectacole pentru copii în limba română.', team: 'Echipa',
    },
    en: {
      welcome: 'Welcome to the website of the “Andrei Mureșanu” Theatre, which friends call TAM for short: a place where culture comes alive through performances that combine tradition and innovation.',
      drawing: 'The theatre building, with its façade of coloured slats (simplified drawing after the sketches published by the theatre)',
      lately: 'Announced for December 2026', all: 'All of autumn 2026', allShows: 'All 20 shows', newest: 'Newest premieres', others: 'Also in the repertoire',
      book: 'Booking by phone', online: 'Tickets online', onlineText: 'The November 2026 programme refers to the Entertix platform.', find: 'Where we are', more: 'Tickets and booking', how: 'Contact and map',
      about: 'Established in 1987, TAM is the only Romanian-language theatre in the Harghita-Covasna region, and the only one in the region that produces shows for children in Romanian.', team: 'The team',
    },
    hu: {
      welcome: 'Üdvözlünk az „Andrei Mureșanu” Színház honlapján, amelyet barátaink röviden TAM-nak hívnak: itt a kultúra a hagyományt és az innovációt ötvöző előadásokon keresztül elevenedik meg.',
      drawing: 'A színház épülete a színes lamellás homlokzattal (egyszerűsített rajz a színház által közzétett vázlatok alapján)',
      lately: '2026 decemberére meghirdetve', all: 'A teljes 2026-os ősz', allShows: 'Mind a 20 előadás', newest: 'Legújabb bemutatók', others: 'További előadások',
      book: 'Telefonos foglalás', online: 'Jegyek online', onlineText: 'A 2026. novemberi program az Entertix felületre irányít.', find: 'Hol vagyunk', more: 'Jegyek és foglalás', how: 'Kapcsolat és térkép',
      about: 'Az 1987-ben alapított TAM az egyetlen román nyelvű színház a Hargita-Kovászna régióban, és a régióban egyedüliként készít román nyelvű előadásokat gyerekeknek.', team: 'A csapat',
    },
  }[lang]
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <h1>
            {t.theatre} <span>{t.city}</span>
          </h1>
          <p>{keep(x.welcome)}</p>
          <p className="buttons">
            <a className="btn" href={href(lang, 'programme')}>
              {t.monthly}
            </a>
            <a className="btn ghost" href={href(lang, 'shows')}>
              {t.shows}
            </a>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cladire.svg" width={1600} height={460} alt={x.drawing} />
      </div>
      <Section title={t.monthly}>
        <div className="split">
          <div>
            <NoneAhead lang={lang} />
            <p className="more">
              <a className="btn" href={PROGRAMME_PDF.url} rel="noopener">
                {pdfLabel(lang)}
              </a>
            </p>
          </div>
          <div>
            <h3 className="flush">{x.lately}</h3>
            <Rows lang={lang} events={last} shows={shows} />
            <p className="more">
              <a href={href(lang, 'programme')}>{x.all}</a>
            </p>
          </div>
        </div>
      </Section>
      <Section title={t.shows} tint>
        <h3>{x.newest}</h3>
        <Cards lang={lang} shows={shows.slice(0, 4)} level={4} />
        <h3 className="gap">{x.others}</h3>
        <Cards lang={lang} shows={['mobila-si-durere', 'sakura-sandwich', 'la-ronde', 'richard-iii'].map((k) => shows.find((s) => s.slug === k)!)} level={4} />
        <p className="more">
          <a href={href(lang, 'shows')}>{x.allShows}</a>
          <a href={href(lang, 'archive')}>{t.archive}</a>
        </p>
      </Section>
      <Section title={t.tickets}>
        <div className="three">
          <div>
            <h3>{x.book}</h3>
            <p>
              <a className="big" href={BOOKING.href}>
                {BOOKING.label}
              </a>
              <br />
              Ioana Clinciu
            </p>
            <p>
              <a href={href(lang, 'tickets')}>{x.more}</a>
            </p>
          </div>
          <div>
            <h3>{x.online}</h3>
            <p>{x.onlineText}</p>
            <p>
              <Ext lang={lang} href={ENTERTIX}>
                entertix.ro
              </Ext>
            </p>
          </div>
          <div>
            <h3>{x.find}</h3>
            <p>
              {ADDRESS[0]}
              <br />
              {ADDRESS[1]}
            </p>
            <p>
              <a href={href(lang, 'contact')}>{x.how}</a>
            </p>
          </div>
        </div>
      </Section>
      <section className="band">
        <div className="wrap">
          <h2>{t.aboutTam}</h2>
          <p className="lead">{x.about}</p>
          <p className="more">
            <a href={href(lang, 'about')}>{t.aboutTam}</a>
            <a href={href(lang, 'team')}>{x.team}</a>
            <a href={href(lang, 'festivals')}>{t.festivals}</a>
          </p>
        </div>
      </section>
    </>
  )
}

export async function Programme({ lang }: P) {
  const t = T[lang]
  const shows = await getShows(false)
  const months = [...new Set(EVENTS.map((e) => e.date.slice(0, 7)))].reverse()
  const x = {
    ro: {
      last: 'Ultimul program publicat', season: 'Stagiunea 2026/2027. Programul lunar apare ca PDF pe site-ul teatrului.', past: 'Anunțate în toamna 2026',
      note: 'Datele sunt cele anunțate de teatru în programul din noiembrie și pe paginile evenimentelor. Toate au trecut.', follow: 'Datele noi apar pe site-ul oficial și pe paginile teatrului:',
      todo: 'programul pentru următoarele luni.',
    },
    en: {
      last: 'Latest published programme', season: 'Season 2026/2027. The monthly programme is published as a PDF on the theatre’s website.', past: 'Announced for autumn 2026',
      note: 'These are the dates announced by the theatre in the November programme and on its event pages. All of them have passed.', follow: 'New dates appear on the official website and on the theatre’s pages:',
      todo: 'the programme for the coming months.',
    },
    hu: {
      last: 'A legutóbbi közzétett program', season: '2026/2027-es évad. A havi program PDF-ben jelenik meg a színház honlapján.', past: '2026 őszére meghirdetve',
      note: 'A színház novemberi programjában és eseményoldalain meghirdetett időpontok. Valamennyi elmúlt.', follow: 'Az új időpontok a hivatalos honlapon és a színház oldalain jelennek meg:',
      todo: 'a következő hónapok programja.',
    },
  }[lang]
  return (
    <>
      <PageHead title={t.monthly} />
      <Section>
        <div className="split">
          <div>
            <NoneAhead lang={lang} />
            <Todo lang={lang}>{x.todo}</Todo>
          </div>
          <div>
            <h2 className="h3">{x.last}</h2>
            <p>{keep(x.season)}</p>
            <p>
              <a className="btn" href={PROGRAMME_PDF.url} rel="noopener">
                {pdfLabel(lang)}
              </a>
            </p>
            <p>
              {keep(x.follow)} <a href={OFFICIAL}>tam.ro</a>,{' '}
              {SOCIAL.map(([l, u], i) => (
                <React.Fragment key={u}>
                  {i > 0 && ', '}
                  <a href={u}>{l}</a>
                </React.Fragment>
              ))}
              .
            </p>
          </div>
        </div>
      </Section>
      <Section title={x.past} tint>
        <p>{x.note}</p>
        {months.map((m) => (
          <section key={m} className="month">
            <h3>{monthYear(lang, m)}</h3>
            <Rows lang={lang} shows={shows} events={EVENTS.filter((e) => e.date.startsWith(m))} />
          </section>
        ))}
      </Section>
    </>
  )
}

export async function Shows({ lang }: P) {
  const shows = await getShows(false)
  const lead = {
    ro: 'Cele 20 de spectacole publicate de teatru la „Repertoriu curent”, de la cea mai nouă premieră la cea mai veche.',
    en: 'The 20 shows the theatre lists under “Current repertoire”, from the newest premiere to the oldest.',
    hu: 'A színház által az „Aktuális előadások” között közzétett 20 előadás, a legújabb bemutatótól a legrégebbiig.',
  }[lang]
  return (
    <>
      <PageHead title={T[lang].shows}>
        <p>{lead}</p>
      </PageHead>
      <Section>
        <Cards lang={lang} shows={shows} />
      </Section>
    </>
  )
}

export async function Archive({ lang }: P) {
  const shows = await getShows(true)
  const seasons = [...new Set(shows.map((s) => s.season!))]
  const lead = {
    ro: 'Spectacole din stagiunile trecute, așa cum le păstrează arhiva teatrului.',
    en: 'Shows from past seasons, as kept in the theatre’s archive.',
    hu: 'Korábbi évadok előadásai a színház archívumából.',
  }[lang]
  return (
    <>
      <PageHead title={T[lang].archive}>
        <p>{lead}</p>
      </PageHead>
      {seasons.map((s, i) => (
        <Section key={s} title={`${T[lang].season} ${s}`} tint={i % 2 === 1}>
          <Cards lang={lang} level={3} shows={shows.filter((x) => x.season === s)} />
        </Section>
      ))}
    </>
  )
}

export async function ShowPage({ lang, show }: P & { show: Show }) {
  const t = T[lang]
  const dates = EVENTS.filter((e) => e.slug === show.slug)
  const text = show.text[lang] ?? show.text.ro
  const x = {
    ro: { back: show.archive ? 'Arhivă' : 'Repertoriu curent', dates: 'Reprezentații', none: 'Nicio dată viitoare publicată la', lately: 'Anunțate în toamna 2026:', photos: 'Fotografii și descriere pe site-ul oficial', only: '', noCast: 'distribuția completă.' },
    en: { back: show.archive ? 'Archive' : 'Current repertoire', dates: 'Performances', none: 'No upcoming date published as of', lately: 'Announced for autumn 2026:', photos: 'Photographs and description on the official website', only: 'The description is available in Romanian only.', noCast: 'the full cast.' },
    hu: { back: show.archive ? 'Archívum' : 'Aktuális előadások', dates: 'Előadások', none: 'Nincs közzétett következő időpont. Ellenőrizve:', lately: '2026 őszére meghirdetve:', photos: 'Fényképek és leírás a hivatalos honlapon', only: 'A leírás csak román nyelven érhető el.', noCast: 'a teljes szereposztás.' },
  }[lang]
  const facts: [string, string][] = [
    [t.premiere, formatDays(lang, show.premiere)],
    ...(show.season ? [[t.season, show.season] as [string, string]] : []),
    ...(show.minutes ? [[t.durationLabel, duration(lang, show.minutes) + (show.noBreak ? `, ${t.noBreak}` : '')] as [string, string]] : []),
    ...(show.genre ? [[t.genre, GENRES[show.genre]![lang]] as [string, string]] : []),
    ...(show.age ? [[t.age, t.ageFrom(show.age)] as [string, string]] : []),
  ]
  const warning = {
    ro: 'Spectacolul prezintă nuditate, violență, limbaj licențios, agresiv vizual și auditiv, cu puternic impact emoțional. Nerecomandat persoanelor sub 18 ani.',
    en: 'The show features nudity, violence, licentious language, and visual and auditory aggression, with a strong emotional impact. Not recommended for people under 18.',
    hu: 'Az előadásban meztelenség, erőszak, trágár nyelvezet, vizuális és auditív agresszió látható, erős érzelmi hatású. 18 éven aluliaknak nem ajánlott.',
  }[lang]
  return (
    <div className="section">
      <article className="wrap show">
        <div className="show-poster" data-plain={show.poster ? undefined : true}>
          <Poster show={show} lang={lang} sizes="(min-width: 768px) 420px, 90vw" eager />
          {show.poster && <p className="sr">{show.poster.alt}</p>}
        </div>
        <div className="show-text">
          <p className="back">
            <a href={href(lang, show.archive ? 'archive' : 'shows')}>{x.back}</a>
          </p>
          <h1>{show.title[lang]}</h1>
          <p className="by">{show.by[lang]}</p>
          {lang !== 'ro' && show.title[lang] !== show.title.ro && <p className="soft" lang="ro">{show.title.ro}</p>}
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {show.slug === 'blasted' && <p className="warn">{warning}</p>}
          {!show.archive && (
            <>
              <h2>{x.dates}</h2>
              <p>
                {x.none} {formatDate(lang, READ)}
                {lang !== 'hu' && '.'}
              </p>
              {dates.length > 0 && (
                <>
                  <p className="tight">{x.lately}</p>
                  <ul className="list">
                    {dates.map((e) => (
                      <li key={e.date}>
                        {capital(weekday(lang, e.date))}, {dayAndMonth(lang, e.date)}, {e.time}, {PLACES[e.place][lang]}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
          <h2>{t.aboutShow}</h2>
          {!show.text[lang] && <p className="soft">{x.only}</p>}
          <div lang={show.text[lang] ? undefined : 'ro'}>
            {text.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          {show.credits.length > 0 && (
            <>
              <h2>{t.credits}</h2>
              <dl className="credits">
                {show.credits.map(([k, v]) => (
                  <div key={k}>
                    <dt>{ROLES[k]![lang]}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {show.cast.length > 0 && (
            <>
              <h2>{t.cast}</h2>
              <ul className="cast">
                {show.cast.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </>
          )}
          <p className="more">
            {show.video && (
              <Ext lang={lang} href={show.video}>
                {t.video}
              </Ext>
            )}
            <Ext lang={lang} href={show.source.replace('.ro/', lang === 'ro' ? '.ro/' : `.ro/${lang}/`)}>
              {keep(x.photos)}
            </Ext>
          </p>
        </div>
      </article>
    </div>
  )
}

export async function About({ lang }: P) {
  const [first, ...rest] = ABOUT[lang]
  const front = await getPhoto(1)
  const x = {
    ro: {
      cap: 'Clădirea din Str. Kőrösi Csoma Sándor nr. 10, schiță 3D din raportul de activitate 2023.', h: 'Repere', src: 'Sursa: raportul de activitate 2023 și pagina „Despre” a teatrului.',
      m: [['1987', 'Teatrul ia ființă, la început ca secție a Teatrului Tamási Áron.'], ['1991', 'Devine Teatrul „Andrei Mureșanu”.'], ['2015', 'Primește în administrare Sala Arta, la 1 decembrie.'], ['2016', 'Începe Festivalul DbutanT.'], ['2020', 'Primul spectacol VR360 din România, „Zbor deasupra unui cuib de cuci”.']],
      org: 'Teatrul funcționează în subordinea Consiliului Local al Municipiului Sfântu Gheorghe.',
    },
    en: {
      cap: 'The building at Str. Kőrösi Csoma Sándor 10, 3D sketch from the 2023 activity report.', h: 'Milestones', src: 'Source: the 2023 activity report and the theatre’s “About” page.',
      m: [['1987', 'The theatre is founded, at first as a section of the Tamási Áron Theatre.'], ['1991', 'It becomes the “Andrei Mureșanu” Theatre.'], ['2015', 'It takes over the Arta hall on 1 December.'], ['2016', 'The DbutanT Festival begins.'], ['2020', 'The first VR360 show in Romania, “Zbor deasupra unui cuib de cuci”.']],
      org: 'The theatre is subordinated to the Local Council of the Municipality of Sfântu Gheorghe.',
    },
    hu: {
      cap: 'A Kőrösi Csoma Sándor utca 10. szám alatti épület, 3D-vázlat a 2023-as tevékenységi jelentésből.', h: 'Mérföldkövek', src: 'Forrás: a 2023-as tevékenységi jelentés és a színház „Rólunk” oldala.',
      m: [['1987', 'Megalakul a színház, kezdetben a Tamási Áron Színház tagozataként.'], ['1991', '„Andrei Mureșanu” Színház lesz belőle.'], ['2015', 'December 1-jén átveszi az Arta termet.'], ['2016', 'Elindul a DbutanT Fesztivál.'], ['2020', 'Az első romániai VR360 előadás, a „Száll a kakukk fészkére”.']],
      org: 'A színház Sepsiszentgyörgy Megyei Jogú Város Helyi Tanácsának alárendeltségében működik.',
    },
  }[lang]
  return (
    <>
      <PageHead title={T[lang].aboutTam}>
        <p>{first}</p>
      </PageHead>
      <Section>
        <div className="split wide-left top-align">
          <div>
            {rest.map((p) => (
              <p key={p.slice(0, 30)}>{keep(p)}</p>
            ))}
            <p>{x.org}</p>
          </div>
          <figure>
            <Pic photo={front} sizes="(min-width: 768px) 420px, 90vw" alt={lang === 'ro' ? undefined : x.cap} />
            <figcaption>{x.cap}</figcaption>
          </figure>
        </div>
      </Section>
      <Section title={x.h} tint>
        <ol className="timeline">
          {x.m.map(([y, d]) => (
            <li key={y}>
              <strong>{y}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <p className="soft">{x.src}</p>
      </Section>
    </>
  )
}

export async function Halls({ lang }: P) {
  const side = await getPhoto(2)
  const x = {
    ro: {
      seats: '100 de locuri', arta: ['Sala în care se joacă spectacolele teatrului. Pe site, capacitatea este de 100 de locuri.', 'Raportul de activitate 2023 precizează: la majoritatea spectacolelor, 4 rânduri a câte 25 de locuri; maximum 120 de locuri. Publicul intră prin foaierul principal, comun cu cele două cinematografe.'],
      atelier: 'În curând, Teatrul „Andrei Mureșanu” se va extinde cu o nouă sală de spectacole, pregătită să găzduiască noi producții și colaborări artistice.', soon: 'În curând',
      cap: 'Schiță 3D a clădirii, din raportul de activitate 2023.', tech: 'Tehnic', plans: 'Planuri și schițe Sala Arta (arhivă ZIP)', todo: 'data deschiderii Sălii Atelier, dotările tehnice și accesul pentru persoane cu dizabilități.', a: 'Sala Arta', b: 'Sala Atelier',
    },
    en: {
      seats: '100 seats', arta: ['The hall where the theatre performs. The website gives a capacity of 100 seats.', 'The 2023 activity report adds: for most shows, 4 rows of 25 seats; 120 seats at most. The audience enters through the main foyer, shared with the two cinemas.'],
      atelier: 'The “Andrei Mureșanu” Theatre will soon expand with a new auditorium, ready to host new productions and artistic collaborations.', soon: 'Coming soon',
      cap: '3D sketch of the building, from the 2023 activity report.', tech: 'Technical', plans: 'Plans and sketches of the Arta hall (ZIP archive)', todo: 'the opening date of the Atelier hall, technical equipment and access for people with disabilities.', a: 'Arta hall', b: 'Atelier hall',
    },
    hu: {
      seats: '100 férőhely', arta: ['A színház előadásainak helyszíne. A honlap szerint 100 férőhelyes.', 'A 2023-as tevékenységi jelentés szerint a legtöbb előadáson 4 sorban, soronként 25 hely van; legfeljebb 120 férőhely. A közönség a két mozival közös főbejárati előcsarnokon át érkezik.'],
      atelier: 'Az „Andrei Mureșanu” Színház hamarosan egy új nézőtérrel bővül, amely készen áll új produkciók és művészeti együttműködések befogadására.', soon: 'Hamarosan',
      cap: 'Az épület 3D-vázlata a 2023-as tevékenységi jelentésből.', tech: 'Műszaki információk', plans: 'Az Arta terem tervei és vázlatai (ZIP)', todo: 'az Atelier terem megnyitásának időpontja, a műszaki felszereltség és az akadálymentes hozzáférés.', a: 'Arta terem', b: 'Atelier terem',
    },
  }[lang]
  return (
    <>
      <PageHead title={T[lang].halls} />
      <Section>
        <div className="split top-align">
          <div>
            <h2>{x.a}</h2>
            <p className="big">{x.seats}</p>
            {x.arta.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2 className="gap">{x.b}</h2>
            <p>
              <span className="status">{x.soon}</span>
            </p>
            <p>{x.atelier}</p>
          </div>
          <figure>
            <Pic photo={side} sizes="(min-width: 768px) 560px, 90vw" alt={lang === 'ro' ? undefined : x.cap} />
            <figcaption>{x.cap}</figcaption>
          </figure>
        </div>
      </Section>
      <Section title={x.tech} tint>
        <Docs lang={lang} items={[[x.plans, PLANS]]} />
        <Todo lang={lang}>{x.todo}</Todo>
      </Section>
    </>
  )
}

export async function Team({ lang }: P) {
  const shows = await getShows(false)
  const x = {
    ro: { lead: 'Lângă fiecare nume, spectacolele din repertoriul curent în a căror distribuție apare.', dir: 'Regizori', man: 'Manager', portraits: 'Portretele echipei sunt pe pagina „Despre” a site-ului oficial', todo: 'portretele, echipa tehnică și echipa administrativă.' },
    en: { lead: 'Beside each name, the shows of the current repertoire whose cast lists it.', dir: 'Directors', man: 'Manager', portraits: 'Portraits of the team are on the “About” page of the official website', todo: 'the portraits, the technical team and the administrative team.' },
    hu: { lead: 'Minden név mellett azok az aktuális előadások, amelyek szereposztásában megjelenik.', dir: 'Rendezők', man: 'Menedzser', portraits: 'A csapat portréi a hivatalos honlap „Rólunk” oldalán láthatók', todo: 'a portrék, a műszaki és az adminisztratív csapat.' },
  }[lang]
  return (
    <>
      <PageHead title={T[lang].team}>
        <p>{x.lead}</p>
      </PageHead>
      <Section>
        <ul className="people">
          {TEAM.map(({ name, match }) => {
            const plays = shows.filter((s) => s.cast.some((c) => match.test(c)))
            return (
              <li key={name}>
                <h2>{name}</h2>
                <p>
                  {plays.map((s, i) => (
                    <React.Fragment key={s.slug}>
                      {i > 0 && ', '}
                      <a href={href(lang, 'shows', s.slug)}>{s.title[lang]}</a>
                    </React.Fragment>
                  ))}
                </p>
              </li>
            )
          })}
        </ul>
      </Section>
      <Section tint>
        <div className="split top-align">
          <div>
            <h2>{x.dir}</h2>
            <p>
              Radu Afrim
              <br />
              Cristian Ban
            </p>
            <h2 className="gap">{x.man}</h2>
            <p>
              Anna Maria Popa
              <br />
              <a href="mailto:manager@tam.ro">manager@tam.ro</a>
            </p>
          </div>
          <div>
            <Todo lang={lang}>{x.todo}</Todo>
            <p>
              <Ext lang={lang} href={OFFICIAL + (lang === 'ro' ? '' : lang + '/') + 'actori'}>
                {keep(x.portraits)}
              </Ext>
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}

export async function Info({ lang }: P) {
  const x = {
    ro: { rep: 'Raport de activitate', pay: 'Situația drepturilor salariale', payText: 'Pentru 2022 și 2023, teatrul trimite la rapoartele de activitate.', wealth: 'Declarație de avere', y: (y: number, mb: string) => `Raport de activitate ${y} (PDF, ${mb} MB)`, m1: 'rapoartele pentru 2020, 2021 și 2024.', m2: 'situațiile pentru 2020, 2021 și 2024.', m3: 'declarațiile pentru 2020–2024.', privacy: 'GDPR, termeni și condiții', m4: 'textele despre protecția datelor și condițiile de utilizare.', ask: 'Pentru alte informații publice, scrieți la' },
    en: { rep: 'Activity report', pay: 'Pay entitlements', payText: 'For 2022 and 2023, the theatre refers to the activity reports.', wealth: 'Wealth statement', y: (y: number, mb: string) => `Activity report ${y} (PDF, ${mb} MB, in Romanian)`, m1: 'the reports for 2020, 2021 and 2024.', m2: 'the statements for 2020, 2021 and 2024.', m3: 'the statements for 2020–2024.', privacy: 'GDPR, terms and conditions', m4: 'the texts on data protection and terms of use.', ask: 'For other public information, write to' },
    hu: { rep: 'Tevékenységi jelentés', pay: 'Fizetési jogok helyzete', payText: '2022-re és 2023-ra a színház a tevékenységi jelentésekre hivatkozik.', wealth: 'Vagyonnyilatkozat', y: (y: number, mb: string) => `${y}. évi tevékenységi jelentés (PDF, ${mb} MB, román nyelven)`, m1: 'a 2020-as, 2021-es és 2024-es jelentés.', m2: 'a 2020-as, 2021-es és 2024-es kimutatás.', m3: 'a 2020–2024-es nyilatkozatok.', privacy: 'GDPR, felhasználási feltételek', m4: 'az adatvédelmi és felhasználási feltételek szövege.', ask: 'További közérdekű információkért írjon ide:' },
  }[lang]
  const dot = lang === 'en' ? '.' : ','
  const reports: [string, string][] = [
    [x.y(2023, `14${dot}3`), REPORT_2023],
    [x.y(2022, `13${dot}8`), REPORT_2022],
  ]
  return (
    <>
      <PageHead title={T[lang].info} />
      <Section title={x.rep}>
        <Docs lang={lang} items={reports} />
        <Todo lang={lang}>{x.m1}</Todo>
      </Section>
      <Section title={x.pay} tint>
        <p>{x.payText}</p>
        <Docs lang={lang} items={reports} />
        <Todo lang={lang}>{x.m2}</Todo>
      </Section>
      <Section title={x.wealth}>
        <Todo lang={lang}>{x.m3}</Todo>
      </Section>
      <Section title={x.privacy} tint>
        <Todo lang={lang}>{x.m4}</Todo>
        <p>
          {x.ask} <a href="mailto:secretariat@tam.ro">secretariat@tam.ro</a>
        </p>
      </Section>
    </>
  )
}

export async function Festivals({ lang }: P) {
  const x = {
    ro: { posterYear: 'Afișul ediției din 2023', todo: 'edițiile din 2025 și 2026 ale festivalurilor.' },
    en: { posterYear: 'Poster of the 2023 edition', todo: 'the 2025 and 2026 editions of the festivals.' },
    hu: { posterYear: 'A 2023-as kiadás plakátja', todo: 'a fesztiválok 2025-ös és 2026-os kiadásai.' },
  }[lang]
  const items = await Promise.all(FESTIVALS.map(async (f) => ({ ...f, pic: f.photo ? await getPhoto(f.photo) : undefined })))
  return (
    <>
      <PageHead title={T[lang].festivals} />
      <Section>
        <ul className="fest">
          {items.map((f) => (
            <li key={f.id} id={f.id}>
              <div>
                <h2>{f.title[lang]}</h2>
                {f.when && <p className="when">{f.when[lang]}</p>}
                <p>{keep(f.text[lang])}</p>
                {f.link && (
                  <p>
                    <Ext lang={lang} href={f.link[1]}>
                      {f.link[0]}
                    </Ext>
                  </p>
                )}
              </div>
              {f.pic && (
                <figure>
                  <Pic photo={f.pic} sizes="(min-width: 768px) 300px, 60vw" alt={lang === 'ro' ? undefined : `${f.title[lang].replace(/,.*| 2024/, '')}: ${x.posterYear}`} />
                  <figcaption>{x.posterYear}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ul>
        <Todo lang={lang}>{x.todo}</Todo>
      </Section>
    </>
  )
}

export function Press({ lang }: P) {
  const x = {
    ro: {
      rel: 'Comunicate de presă', art: 'TAM în presă', r1: 'Eva FilmMakers Festival 2024: noutăți în programul celei de-a IV-a ediții (PDF)', r2: 'Teatrul „Andrei Mureșanu” încheie stagiunea cu premiera „Peter Pan” (PDF)', read: 'Vezi articolul', contact: 'Contact pentru presă', todo: 'adresa articolului.',
      a: [
        ['Zgomotul grotesc al umanității. „Mobilă și durere” la FNT, 2024', 'Alina Mariana Maer, LiterNet', '„Superb este finalul spectacolului Mobilă și durere de Teodor Mazilu, regizat de Cristian Ban în interpretarea actorilor Teatrului «Andrei Mureșanu» din Sf. Gheorghe.”'],
        ['„Mobilă și durere” a cucerit Galațiul', 'covasnamedia.ro', 'Spectacolul a câștigat trei premii la cea de-a 35-a ediție a Festivalului Național de Comedie de la Galați.'],
        ['Un mare spectacol se face dansând: „La Ronde”', 'Mihai Brezeanu', 'Despre premiera cu „La Ronde” de Yann Verburgh, regia Eugen Jebeleanu, din 5–6 mai 2023.'],
      ],
    },
    en: {
      rel: 'Press releases', art: 'TAM in the press', r1: 'Eva FilmMakers Festival 2024: news in the programme of the 4th edition (PDF, in Romanian)', r2: '“Andrei Mureșanu” Theatre ends the season with the premiere of “Peter Pan” (PDF, in Romanian)', read: 'Read the article (in Romanian)', contact: 'Press contact', todo: 'the address of the article.',
      a: [
        ['The Grotesque Noise of Humanity. “Furniture and Pain” at FNT, 2024', 'Alina Mariana Maer, LiterNet', '“The ending of the play Furniture and Pain by Teodor Mazilu, directed by Cristian Ban and performed by the actors of the «Andrei Mureșanu» Theater from Sf. Gheorghe, is superb.”'],
        ['“Furniture and Pain” conquered Galați', 'covasnamedia.ro', 'The show won three awards at the 35th edition of the National Comedy Festival in Galați.'],
        ['A great show is made by dancing: “La Ronde”', 'Mihai Brezeanu', 'On the premiere of “La Ronde” by Yann Verburgh, directed by Eugen Jebeleanu, on 5–6 May 2023.'],
      ],
    },
    hu: {
      rel: 'Sajtóközlemények', art: 'A TAM a sajtóban', r1: 'Eva FilmMakers Fesztivál 2024: a negyedik kiadás újdonságai (PDF, román nyelven)', r2: 'Az „Andrei Mureșanu” Színház a „Pán Péter” bemutatójával zárja az évadot (PDF, román nyelven)', read: 'A cikk megtekintése (román nyelven)', contact: 'Sajtókapcsolat', todo: 'a cikk címe.',
      a: [
        ['Az emberiség groteszk zaja. „Bútor és fájdalom” a 2024-es FNT-n', 'Alina Mariana Maer, LiterNet', '„Nagyszerű a vége Teodor Mazilu Bútor és fájdalom című előadásának, amelynek rendezője Cristian Ban, előadói pedig a sepsiszentgyörgyi «Andrei Mureșanu» Színház színészei.”'],
        ['A „Bútor és fájdalom” sikere Galacon', 'covasnamedia.ro', 'Az előadás három díjat nyert a 35. Galaci Nemzeti Vígjátékfesztiválon.'],
        ['Egy nagyszerű előadás táncolva születik meg: „La Ronde”', 'Mihai Brezeanu', 'Yann Verburgh „La Ronde” című darabjának 2023. május 5–6-i bemutatójáról, rendező: Eugen Jebeleanu.'],
      ],
    },
  }[lang]
  const links = [
    'https://agenda.liternet.ro/articol/29357/Alina-Mariana-Maer/Zgomotul-grotesc-al-umanitatii-Mobila-si-durere-la-FNT-2024.html',
    'https://covasnamedia.ro/evenimente-categorie-8607/cultura-actualitate/mobila-si-durere-a-cucerit-galatiul',
    null,
  ]
  return (
    <>
      <PageHead title={T[lang].press} />
      <Section title={x.rel}>
        <Docs lang={lang} items={[[x.r1, RELEASE_EVA], [x.r2, RELEASE_PETER]]} />
      </Section>
      <Section title={x.art} tint>
        <ul className="articles">
          {x.a.map(([title, by, text], i) => (
            <li key={title}>
              <h3>{title}</h3>
              <p className="soft">{by}</p>
              <p>{text}</p>
              {links[i] ? (
                <p>
                  <Ext lang={lang} href={links[i]}>
                    {x.read}
                    <span className="sr">: {title}</span>
                  </Ext>
                </p>
              ) : (
                <Todo lang={lang}>{x.todo}</Todo>
              )}
            </li>
          ))}
        </ul>
      </Section>
      <Section title={x.contact}>
        <p>
          <a href="mailto:pr@tam.ro">pr@tam.ro</a>
        </p>
      </Section>
    </>
  )
}

export function Tickets({ lang }: P) {
  const x = {
    ro: {
      book: 'Rezervări la telefon', who: 'Ioana Clinciu, rezervări bilete și organizare spectacole', desk: 'Info desk', online: 'Online', onlineText: 'Programul din noiembrie 2026 anunță: „Bilete disponibile pe ENTERTIX.RO”.', vr: 'Spectacole VR 360, cu cască VR',
      now: 'Înainte de drum', price: 'Prețuri în anul 2023', src: 'Din raportul de activitate 2023. Prețurile de azi pot fi altele; întrebați la rezervare.', todo: 'prețurile actuale, programul casei de bilete și reducerile.',
      rows: [['Spectacole de dramă, elevi și studenți', '10, 15 sau 20 lei'], ['Spectacole de dramă, adulți', '30 lei; pensionari 20 lei'], ['Premiere', '40 lei'], ['Spectacole pentru copii, copii', '10 sau 15 lei'], ['Spectacole pentru copii, adulți', '20 sau 30 lei'], ['Teatru VR', '70 lei un spectacol; 100 lei pachetul promo']], none: 'Vezi programul lunar',
    },
    en: {
      book: 'Booking by phone', who: 'Ioana Clinciu, ticket booking and organising performances', desk: 'Info desk', online: 'Online', onlineText: 'The November 2026 programme says: “Bilete disponibile pe ENTERTIX.RO” (tickets available on ENTERTIX.RO).', vr: 'VR 360 shows, watched with a VR headset',
      now: 'Before you go', price: 'Prices in 2023', src: 'From the 2023 activity report. Today’s prices may differ; ask when booking.', todo: 'current prices, box office hours and discounts.',
      rows: [['Drama, pupils and students', '10, 15 or 20 lei'], ['Drama, adults', '30 lei; pensioners 20 lei'], ['Premieres', '40 lei'], ['Children’s shows, children', '10 or 15 lei'], ['Children’s shows, adults', '20 or 30 lei'], ['VR theatre', '70 lei per show; 100 lei for the promo pack']], none: 'See the monthly programme',
    },
    hu: {
      book: 'Telefonos foglalás', who: 'Ioana Clinciu, jegyfoglalás és előadások szervezése', desk: 'Info desk', online: 'Online', onlineText: 'A 2026. novemberi program szerint: „Bilete disponibile pe ENTERTIX.RO” (jegyek az ENTERTIX.RO oldalon).', vr: 'VR 360 előadások, VR-szemüveggel',
      now: 'Indulás előtt', price: 'Árak 2023-ban', src: 'A 2023-as tevékenységi jelentésből. A mai árak eltérhetnek; érdeklődjön foglaláskor.', todo: 'a jelenlegi árak, a jegypénztár nyitvatartása és a kedvezmények.',
      rows: [['Drámai előadások, diákok', '10, 15 vagy 20 lej'], ['Drámai előadások, felnőttek', '30 lej; nyugdíjasok 20 lej'], ['Bemutatók', '40 lej'], ['Gyerekelőadások, gyerekek', '10 vagy 15 lej'], ['Gyerekelőadások, felnőttek', '20 vagy 30 lej'], ['VR-színház', 'előadásonként 70 lej; promóciós csomag 100 lej']], none: 'A havi program megtekintése',
    },
  }[lang]
  return (
    <>
      <PageHead title={T[lang].tickets} />
      <Section>
        <div className="three">
          <div>
            <h2 className="h3">{x.book}</h2>
            <p>
              <a className="big" href={BOOKING.href}>
                {BOOKING.label}
              </a>
              <br />
              {x.who}
            </p>
            <p>
              {x.desk}: <a href={DESK.href}>{DESK.label}</a>, <a href="mailto:info@tam.ro">info@tam.ro</a>
            </p>
          </div>
          <div>
            <h2 className="h3">{x.online}</h2>
            <p>{x.onlineText}</p>
            <p>
              <Ext lang={lang} href={ENTERTIX}>
                entertix.ro
              </Ext>
            </p>
            <p>
              {x.vr}:{' '}
              <Ext lang={lang} href={TEATRUVR}>
                teatruvr.ro
              </Ext>
            </p>
          </div>
          <div>
            <h2 className="h3">{x.now}</h2>
            <NoneAhead lang={lang} />
            <p>
              <a href={href(lang, 'programme')}>{x.none}</a>
            </p>
          </div>
        </div>
      </Section>
      <Section title={x.price} tint>
        <Todo lang={lang}>{x.todo}</Todo>
        <p>{x.src}</p>
        <dl className="credits">
          {x.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}

export function Contact({ lang }: P) {
  const x = {
    ro: { addr: 'Adresa', map: 'Vezi teatrul pe OpenStreetMap', tel: 'Telefon', book: 'Rezervări bilete și organizare spectacole, Ioana Clinciu', mail: 'E-mail', rows: [['Info desk', 'info'], ['Manager, Anna Maria Popa', 'manager'], ['Secretariat', 'secretariat'], ['Secretar literar', 'secretarliterar'], ['Contabilitate', 'contabilitate'], ['Relații publice', 'pr']], social: 'Rețele sociale', todo: 'programul de lucru cu publicul.' },
    en: { addr: 'Address', map: 'See the theatre on OpenStreetMap', tel: 'Phone', book: 'Ticket booking and organising performances, Ioana Clinciu', mail: 'E-mail', rows: [['Info desk', 'info'], ['Manager, Anna Maria Popa', 'manager'], ['Secretariat', 'secretariat'], ['Literary secretary', 'secretarliterar'], ['Accounting', 'contabilitate'], ['Public relations', 'pr']], social: 'Social media', todo: 'opening hours for the public.' },
    hu: { addr: 'Cím', map: 'A színház az OpenStreetMapen', tel: 'Telefon', book: 'Jegyfoglalás és előadások szervezése, Ioana Clinciu', mail: 'E-mail', rows: [['Info desk', 'info'], ['Menedzser, Anna Maria Popa', 'manager'], ['Titkárság', 'secretariat'], ['Irodalmi titkár', 'secretarliterar'], ['Könyvelés', 'contabilitate'], ['Közönségkapcsolat', 'pr']], social: 'Közösségi média', todo: 'az ügyfélfogadás ideje.' },
  }[lang]
  return (
    <>
      <PageHead title={T[lang].contact} />
      <Section>
        <div className="split top-align">
          <div>
            <h2>{x.addr}</h2>
            <p>
              {T[lang].theatre}
              <br />
              {ADDRESS[0]}
              <br />
              {ADDRESS[1]}
            </p>
            <p>
              <Ext lang={lang} href={MAP}>
                {x.map}
              </Ext>
            </p>
            <h2 className="gap">{x.tel}</h2>
            <p>
              <a className="big" href={BOOKING.href}>
                {BOOKING.label}
              </a>
              <br />
              {x.book}
            </p>
            <p>
              <a className="big" href={DESK.href}>
                {DESK.label}
              </a>
              <br />
              Info desk
            </p>
            <Todo lang={lang}>{x.todo}</Todo>
          </div>
          <div>
            <h2>{x.mail}</h2>
            <dl className="credits">
              {x.rows.map(([k, v]) => (
                <div key={v}>
                  <dt>{k}</dt>
                  <dd>
                    <a href={`mailto:${v}@tam.ro`}>{v}@tam.ro</a>
                  </dd>
                </div>
              ))}
            </dl>
            <h2 className="gap">{x.social}</h2>
            <p className="social">
              {SOCIAL.map(([l, u]) => (
                <Ext key={u} lang={lang} href={u}>
                  {l}
                </Ext>
              ))}
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
