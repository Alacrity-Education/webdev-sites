import { Card } from '@/components/Card'
import { IfPast } from '@/components/IfPast'
import { Ext, Placeholder } from '@/components/Parts'
import { BUILT_AT, concerts, GROUP, hallOf, isoOf, longDate, onDay, type Concert as C } from '@/site/concerts'
import { EVENTBOOK, href, SEAT_PLAN, type Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'

/** "Composer: work" split so the composer can be set apart; other lines stay whole. */
const Work = ({ line }: { line: string }) => {
  const m = line.match(/^([^:]{3,60}): (.+)$/)
  return m ? <li><span className="composer">{m[1]}</span> <span>{m[2]}</span></li> : <li>{line}</li>
}

export function Concert({ c, lang }: { c: C; lang: Lang }) {
  const ro = lang === 'ro'
  const s = t(lang)
  const x = c[lang]
  const i = concerts.indexOf(c)
  const cancelled = c.status === 'cancelled'
  const festival = c.festival && (ro ? 'Festivalul Muzical Internațional „Constantin Silvestri”, ediția a XXXVI-a, 1–30 octombrie 2026' : 'XXXVI. „Constantin Silvestri” Nemzetközi Zenei Fesztivál, 2026. október 1–30.')
  const near = [concerts[i - 1], concerts[i + 1]]
  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <p className="trail"><a href={href('concerts', lang)}>{s.nav.concerts}</a></p>
          <h1>{x.title}</h1>
          <p className="lead"><strong>{onDay(lang, c.date, longDate(lang, c.date))}, {atTime(lang, c.time)}</strong>{hallOf(c, lang)}</p>
          <p>{s.types[c.type]}{x.note ? `, ${x.note}` : ''}</p>
          {festival && <p><a href={`${href('festivals', lang)}#silvestri`}>{festival}</a></p>}
          {!cancelled && (
            <IfPast iso={isoOf(c)} builtAt={BUILT_AT} past={null} ahead={
              <p className="actions"><a className="btn" href={EVENTBOOK} rel="noopener">{c.onSale ? s.ticketsOnline : s.ticketsCheck}<span className="sr"> {s.opensEventbook}</span></a>{c.priceLei && <strong>{c.priceLei} {s.lei}</strong>}</p>} />
          )}
        </div>
      </header>
      <div className="wrap section concert-body">
        <div>
          {cancelled && (
            <p className="alert"><strong>{s.cancelled}.</strong> {ro ? 'Concertul este marcat ca anulat în programul Filarmonicii. Pentru întrebări, sunați la secretariat: 0265 262 548.' : 'A hangverseny a Filharmónia műsorában töröltként szerepel. Kérdés esetén a titkárság: 0265 262 548.'}</p>
          )}
          {!cancelled && <IfPast iso={isoOf(c)} builtAt={BUILT_AT} ahead={null} past={<p className="alert"><strong>{s.past}.</strong> {s.pastText}</p>} />}
          <h2>{ro ? 'Interpreți' : 'Közreműködnek'}</h2>
          <dl className="facts">
            {x.performers.map((p, k) => (
              <div key={k}>
                <dt>{p.role ?? (ro ? 'Solist' : 'Szólista')}</dt>
                {p.names.map((n) => {
                  const [name, ...rest] = n.split(/(?=, | \()/)
                  return <dd key={n}><strong>{name}</strong>{rest.join('')}</dd>
                })}
              </div>
            ))}
          </dl>
          <h2>{ro ? 'În program' : 'Műsoron'}</h2>
          {x.program.length
            ? <ul className="works">{x.program.map((w) => <Work key={w} line={w} />)}</ul>
            : <Placeholder>{ro ? 'De completat: lucrările din program nu sunt publicate pe site-ul actual.' : 'Kiegészítendő: a műsoron szereplő művek nincsenek közzétéve a jelenlegi oldalon.'}</Placeholder>}
          {x.about && <><h2>Neumarkt Brass Quintet</h2><p>{x.about}</p></>}
          {x.context && <ul className="works quiet">{x.context.map((k) => <li key={k}>{k}</li>)}</ul>}
        </div>
        <aside className="concert-side">
          {c.poster && <img className="poster" src={c.poster} width={707} height={1000} loading="lazy" alt={ro ? `Afișul oficial al concertului din ${longDate(lang, c.date)}` : `A hangverseny hivatalos plakátja, ${longDate(lang, c.date)}`} />}
          {!cancelled && (
            <IfPast iso={isoOf(c)} builtAt={BUILT_AT} past={null} ahead={
              <div className="card-body boxed">
                <h2>{ro ? 'Bilete' : 'Jegyek'}</h2>
                {c.priceLei && <p><strong>{c.priceLei} {s.lei}</strong>, {ro ? 'preț întreg, după loc' : 'teljes ár, helytől függően'}</p>}
                <p>{ro ? 'Biletele cu reducere se cumpără doar la casă, până la ora 13:00 în ziua concertului.' : 'Kedvezményes jegy csak a jegyirodában váltható, a hangverseny napján 13 óráig.'} <a href={href('tickets', lang)}>{ro ? 'Prețuri și program' : 'Árak és nyitvatartás'}</a></p>
              </div>} />
          )}
          <ul className="plain">
            {c.programPdf && <li><Ext to={c.programPdf} lang={lang}>{ro ? 'Caietul-program (PDF)' : 'Műsorfüzet (PDF)'}</Ext></li>}
            {c.hall === 'mare' && <li><Ext to={SEAT_PLAN} lang={lang}>{ro ? 'Planul Sălii mari (PDF)' : 'A Nagyterem jegytérképe (PDF)'}</Ext></li>}
          </ul>
        </aside>
      </div>
      <nav className="wrap section" aria-label={ro ? 'Alte concerte' : 'További hangversenyek'}>
        <ul className="cards cards-2">
          {near.filter((n) => n).map((n) => (
            <Card key={n.id} href={href('concerts', lang, n.id)} title={n[lang].title} level={2} struck={n.status === 'cancelled'} badge={n.status === 'cancelled' ? s.cancelled : undefined}
              meta={`${onDay(lang, n.date, longDate(lang, n.date))}, ${atTime(lang, n.time)}`} />
          ))}
        </ul>
      </nav>
    </article>
  )
}
