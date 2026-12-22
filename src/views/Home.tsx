import festivals from '@content/festivals.json'
import ensembles from '@content/text/ensembles.json'

import { NextConcert } from '@/components/NextConcert'
import { Ext } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { Programme } from '@/components/Programme'
import { BUILT_AT, rows } from '@/site/concerts'
import { AUDIENCE_RULES, EVENTBOOK, href, type Lang } from '@/site/routes'

import { NewsList } from './News'

export function Home({ lang }: { lang: Lang }) {
  const all = rows(lang)
  const ro = lang === 'ro'
  return (
    <>
      <section className="hero">
        <div className="hero-panel">
          <h1>{ro ? 'Filarmonica de Stat Târgu Mureș, în Palatul Culturii' : 'Marosvásárhelyi Állami Filharmónia, a Kultúrpalotában'}</h1>
          <NextConcert rows={all} lang={lang} builtAt={BUILT_AT} />
        </div>
        <div className="hero-photo"><Photo name="sala-mare-galerie" lang={lang} eager sizes="(min-width: 900px) 58vw, 100vw" /></div>
      </section>

      <section className="wrap block split">
        <div className="split-head">
          <h2>{ro ? 'Programul concertelor' : 'Műsor'}</h2>
          <p>{ro
            ? 'Concertele simfonice și vocal-simfonice au loc de obicei joia, de la ora 19:00. Marți și duminică sunt, de regulă, concerte camerale sau corale.'
            : 'A zenekar hangversenyei hetente, többnyire csütörtökön 19 órától hallhatók a Kultúrpalota Nagytermében.'}</p>
          <p><a className="more" href={href('concerts', lang)}>{ro ? 'Calendarul complet și arhiva' : 'Teljes naptár és archívum'}</a></p>
        </div>
        <Programme rows={all} lang={lang} builtAt={BUILT_AT} mode="upcoming" limit={6} />
      </section>

      <section className="visit">
        <div className="wrap visit-grid">
          <div>
            <h2>{ro ? 'Cum ajungeți la concert' : 'Így jut el a hangversenyre'}</h2>
            <dl className="facts">
              <div><dt>{ro ? 'Casa de bilete' : 'Jegyiroda'}</dt>
                <dd>{ro ? 'Piața Victoriei nr. 1. Luni–vineri, orele 10–13, iar în zilele de concert și orele 18–19.' : 'Győzelem tér 1. Hétfő–péntek 10–13 óra, hangversenynapokon 18–19 óra között is.'}</dd></div>
              <div><dt>Online</dt>
                <dd>{ro ? 'Pe Eventbook, doar bilete cu preț întreg.' : 'Az Eventbookon, csak teljes árú jegyek.'} <Ext to={EVENTBOOK} lang={lang}>eventbook.ro</Ext></dd></div>
              <div><dt>{ro ? 'Prețuri' : 'Jegyárak'}</dt>
                <dd>{ro ? 'Concerte simfonice în Sala mare: 50 sau 60 de lei. Elevii și studenții plătesc un sfert, pensionarii jumătate.' : 'Szimfonikus hangversenyek a Nagyteremben: 50 vagy 60 lej. Diákoknak negyedár, nyugdíjasoknak fél ár.'}</dd></div>
              <div><dt>{ro ? 'La ușă' : 'Belépés'}</dt>
                <dd>{ro ? 'După începerea concertului se intră în sală doar la pauză. ' : 'A hangverseny kezdete után csak a szünetben lehet belépni. '}<Ext to={AUDIENCE_RULES} lang={lang}>{ro ? 'Regulamentul pentru public' : 'Közönségszabályzat (román)'}</Ext></dd></div>
            </dl>
            <p className="actions"><a className="btn btn-gold" href={href('tickets', lang)}>{ro ? 'Toate prețurile și accesul' : 'Minden jegyár és megközelítés'}</a></p>
          </div>
          <Photo name="palat-candelabre" lang={lang} className="visit-photo" sizes="(min-width: 900px) 40vw, 100vw" />
        </div>
      </section>

      <section className="wrap block">
        <h2>{ro ? 'Trei ansambluri, o scenă' : 'Három együttes, egy színpad'}</h2>
        <ul className="ensembles">
          {([['orchestra', 'orchestra'], ['choir', 'corul-mixt'], ['quartet', 'cvartetul-tiberius']] as const).map(([key, slug]) => {
            const e = ensembles[slug]
            return (
              <li key={key}>
                <a href={href(key, lang)}>
                  <Photo name={e.image as 'orchestra'} lang={lang} decorative sizes="(min-width: 900px) 50vw, 100vw" />
                  <h3>{e[lang].name}</h3>
                </a>
                <p>{e[lang].short}</p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="palace">
        <Photo name="palat-bolti" lang={lang} />
        <div className="palace-text">
          <h2>{ro ? 'Palatul Culturii' : 'A Kultúrpalota'}</h2>
          <p>{ro
            ? 'Construit între 1911 și 1913, Palatul Culturii este casa Filarmonicii. Sala mare are 700 de locuri și una dintre cele mai cunoscute orgi din România; Sala mică, cu peste 200 de locuri, găzduiește muzica de cameră.'
            : 'A Filharmónia otthona a Kultúrpalota. A zenekar hetente ad hangversenyt a Nagyteremben, a Kisterem a kamarazenéé.'}</p>
          <p><a className="more" href={`${href('about', lang)}#palat`}>{ro ? 'Despre sediu și istoria Filarmonicii' : 'A Filharmónia története'}</a></p>
        </div>
      </section>

      <section className="wrap block split">
        <div className="split-head">
          <h2>{ro ? 'Festivalurile anului' : 'Az év fesztiváljai'}</h2>
          <p><a className="more" href={href('festivals', lang)}>{ro ? 'Povestea fiecărui festival' : 'A fesztiválok története'}</a></p>
        </div>
        <ul className="fest-list">
          {festivals.filter((f) => f.month).map((f) => (
            <li key={f.id}><span>{f.month![lang]}</span><a href={`${href('festivals', lang)}#${f.id}`}>{f[lang].name}</a></li>
          ))}
        </ul>
      </section>

      <section className="wrap block split block-last">
        <div className="split-head">
          <h2>{ro ? 'Noutăți' : 'Hírek'}</h2>
          <p><a className="more" href={href('news', lang)}>{ro ? 'Toate anunțurile' : 'Minden hír'}</a></p>
        </div>
        <NewsList lang={lang} limit={3} brief />
      </section>
    </>
  )
}
