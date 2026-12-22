import festivals from '@content/festivals.json'
import ensembles from '@content/text/ensembles.json'

import { Card } from '@/components/Card'
import { NextConcert } from '@/components/NextConcert'
import { Duo, Ext } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { Programme } from '@/components/Programme'
import { BUILT_AT, rows } from '@/site/concerts'
import type { ImageName } from '@/site/images'
import { AUDIENCE_RULES, EVENTBOOK, href, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

import { NewsList } from './News'

export const EnsembleCards = ({ lang }: { lang: Lang }) => (
  <ul className="cards">
    {([['orchestra', 'orchestra'], ['choir', 'corul-mixt'], ['quartet', 'cvartetul-tiberius']] as const).map(([key, slug]) => {
      const e = ensembles[slug]
      return (
        <Card key={key} href={href(key, lang)} title={e[lang].name}
          image={<Photo name={e.image as ImageName} lang={lang} decorative sizes="(min-width: 900px) 27rem, 100vw" />}>
          <p>{e[lang].short}</p>
        </Card>
      )
    })}
  </ul>
)

export function Home({ lang }: { lang: Lang }) {
  const all = rows(lang)
  const ro = lang === 'ro'
  return (
    <>
      <section className="hero">
        <Photo name="concert-februarie" lang={lang} eager />
        <div className="wrap hero-text">
          <h1>{t(lang).site}</h1>
          <p className="actions">
            <a className="btn" href={href('tickets', lang)}>{ro ? 'Bilete și prețuri' : 'Jegyek és árak'}</a>
            <a className="btn btn-second" href={href('concerts', lang)}>{ro ? 'Programul concertelor' : 'Műsor'}</a>
          </p>
        </div>
      </section>

      <section className="wrap section">
        <NextConcert rows={all} lang={lang} builtAt={BUILT_AT} />
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Programul concertelor' : 'Műsor'}</h2>
        <p className="intro">{ro
          ? 'Concertele simfonice și vocal-simfonice au loc de obicei joia, de la ora 19:00. Marți și duminică sunt, de regulă, concerte camerale sau corale.'
          : 'A zenekar hangversenyei hetente, többnyire csütörtökön 19 órától hallhatók a Kultúrpalota Nagytermében.'}</p>
        <Programme rows={all} lang={lang} builtAt={BUILT_AT} mode="upcoming" limit={6} />
        <p className="after"><a href={href('concerts', lang)}>{ro ? 'Calendarul complet și arhiva' : 'Teljes naptár és archívum'}</a></p>
      </section>

      <section className="tint">
        <div className="wrap">
          <Duo image="palat-candelabre" lang={lang}>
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
            <p className="actions"><a className="btn btn-second" href={href('tickets', lang)}>{ro ? 'Toate prețurile și accesul' : 'Minden jegyár és megközelítés'}</a></p>
          </Duo>
        </div>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Trei ansambluri, o scenă' : 'Három együttes, egy színpad'}</h2>
        <EnsembleCards lang={lang} />
      </section>

      <section className="wrap section">
        <Duo image="palat-bolti" lang={lang}>
          <h2>{ro ? 'Palatul Culturii' : 'A Kultúrpalota'}</h2>
          <p>{ro
            ? 'Construit între 1911 și 1913, Palatul Culturii este casa Filarmonicii. Sala mare are 700 de locuri și una dintre cele mai cunoscute orgi din România; Sala mică, cu peste 200 de locuri, găzduiește muzica de cameră.'
            : 'A Filharmónia otthona a Kultúrpalota. A zenekar hetente ad hangversenyt a Nagyteremben, a Kisterem a kamarazenéé.'}</p>
          <p className="actions"><a className="btn btn-second" href={`${href('about', lang)}#palat`}>{ro ? 'Despre sediu și istoria Filarmonicii' : 'A Filharmónia története'}</a></p>
        </Duo>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Festivalurile anului' : 'Az év fesztiváljai'}</h2>
        <ul className="cards cards-4">
          {festivals.filter((f) => f.month).map((f) => (
            <Card key={f.id} href={`${href('festivals', lang)}#${f.id}`} title={f[lang].name} meta={f.month![lang]} />
          ))}
        </ul>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Noutăți' : 'Hírek'}</h2>
        <NewsList lang={lang} limit={3} brief />
        <p className="after"><a href={href('news', lang)}>{ro ? 'Toate anunțurile' : 'Minden hír'}</a></p>
      </section>
    </>
  )
}
