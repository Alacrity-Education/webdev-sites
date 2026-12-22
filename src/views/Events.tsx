import { Banner } from '@/components/Img'
import { Card } from '@/components/Card'
import { IfPast } from '@/components/IfPast'
import { MonthGrid } from '@/components/MonthGrid'
import { Ext, PageHead } from '@/components/Parts'
import { Programme } from '@/components/Programme'
import { BUILT_AT, concerts, earlier, isoOf, longDate, onDay, READ_ON, rows, toRow, type Concert } from '@/site/concerts'
import { href, OFFICIAL, SEAT_PLAN, UPLOADS, type Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'

export function Events({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const all = rows(lang)
  const months = [...new Set(all.map((r) => r.month))]
  return (
    <>
      <PageHead title={ro ? 'Evenimentele Filarmonicii' : 'Our events'}
        lead={ro ? 'Concertele din ianuarie și februarie 2027, în Sala Palatului Cultural. Toate încep la ora 19:00.' : 'Concerts in January and February 2027 at the Palace of Culture. All of them start at 19:00.'} />
      <div className="wrap section programme-page">
        <aside className="cals" aria-label={ro ? 'Calendar' : 'Calendar'}>{months.map((m) => <MonthGrid key={m} month={m} rows={all} lang={lang} />)}</aside>
        <div>
          <Programme rows={all} lang={lang} builtAt={BUILT_AT} mode="upcoming" />
          <p className="after quiet">
            {ro ? `Program preluat la ${longDate(lang, READ_ON)}. Varianta la zi este pe ` : `Programme read on ${longDate(lang, READ_ON)}. The current version is on the `}
            <Ext to={`${OFFICIAL}/evenimente/`} lang={lang}>{ro ? 'site-ul oficial' : 'official website'}</Ext>.
          </p>
        </div>
      </div>
      <section className="tint">
        <div className="wrap">
          <h2>{ro ? 'Au avut loc recent' : 'Recent concerts'}</h2>
          <Programme rows={[...earlier(lang), ...all]} lang={lang} builtAt={BUILT_AT} mode="past" limit={6} />
          <p className="after">
            <Ext to={`${OFFICIAL}/evenimente/`} lang={lang}>{ro ? 'Arhiva evenimentelor' : 'Event archive'}</Ext>
          </p>
        </div>
      </section>
    </>
  )
}

/** "Composer: work" split so the composer can be set apart; other lines stay whole. */
const Work = ({ line }: { line: string }) => {
  const m = line.match(/^([^:]{3,60}): (.+)$/)
  return m ? <li><strong>{m[1]}</strong><span>{m[2]}</span></li> : <li><strong>{line}</strong></li>
}

export function Event({ c, lang }: { c: Concert; lang: Lang }) {
  const ro = lang === 'ro'
  const s = t(lang)
  const x = c[lang]
  const i = concerts.indexOf(c)
  const near = [concerts[i - 1], concerts[i + 1]].filter(Boolean)
  return (
    <article>
      <PageHead title={x.title} trail={<a href={href('events', lang)}>{s.nav.events}</a>}
        image={<Banner name={c.banner} eager sizes="(min-width: 900px) 40rem, 100vw" alt={ro ? `Imaginea oficială a concertului „${x.title.replace(/[„”]/g, '')}”` : `Official picture for “${x.title.replace(/[“”]/g, '')}”`} />}>
        <p className="lead">{s.types[c.type]}</p>
        <p className="when"><strong>{onDay(lang, c.date)}, {atTime(lang, c.time)}</strong><br />{s.hall}</p>
        <IfPast iso={isoOf(c)} builtAt={BUILT_AT} past={<p><strong>{s.past}.</strong> {s.pastText}</p>}
          ahead={<p className="actions"><a className="btn" href={c.tickets} rel="noopener">{s.buy}<span className="sr"> {s.onBilete}</span></a><a className="btn btn-second" href={href('tickets', lang)}>{ro ? 'Prețuri și reduceri' : 'Prices and reductions'}</a></p>} />
      </PageHead>
      <div className="wrap section halves">
        <div>
          <h2>{ro ? 'În program' : 'Programme'}</h2>
          <ul className="works">{x.program.map((w) => <Work key={w} line={w} />)}</ul>
          {x.note && <p className="placeholder">{x.note}</p>}
          <h2>{ro ? 'Interpreți' : 'Performers'}</h2>
          <dl className="facts">
            {x.performers.map((p) => (
              <div key={p.role}><dt>{p.role}</dt>{p.names.map((n) => {
                const [name, ...rest] = n.split(/(?=, )/)
                return <dd key={n}><strong>{name}</strong>{rest.join('')}</dd>
              })}</div>
            ))}
          </dl>
        </div>
        <div>
          <h2>{ro ? 'Despre concert' : 'About the concert'}</h2>
          {x.about.map((p) => <p key={p}>{p}</p>)}
          <ul className="plain after">
            <li><Ext to={`${UPLOADS}${c.poster}.jpg`} lang={lang}>{ro ? 'Afișul concertului' : 'Concert poster'}</Ext></li>
            <li><Ext to={SEAT_PLAN} lang={lang}>{ro ? 'Harta sălii (PDF)' : 'Seating plan (PDF)'}</Ext></li>
            <li><Ext to={`${OFFICIAL}/evenimente/${c.page}/`} lang={lang}>{ro ? 'Concertul pe site-ul oficial' : 'This concert on the official website'}</Ext></li>
          </ul>
        </div>
      </div>
      <nav className="wrap section" aria-label={ro ? 'Alte concerte' : 'Other concerts'}>
        <h2>{ro ? 'Alte concerte' : 'Other concerts'}</h2>
        <ul className="cards cards-2">
          {near.map((n) => {
            const r = toRow(n, lang)
            return <Card key={n.id} href={r.href} title={r.title} meta={`${r.when}, ${atTime(lang, n.time)}`}>{r.people && <p>{r.people}</p>}</Card>
          })}
        </ul>
      </nav>
    </article>
  )
}
