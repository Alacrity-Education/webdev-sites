import { IfPast } from '@/components/IfPast'
import { Ext, Placeholder } from '@/components/Parts'
import { BUILT_AT, concerts, GROUP, hallOf, isoOf, longDate, monthYear, weekday, type Concert as C } from '@/site/concerts'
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
    <article className="concert" data-group={GROUP[c.type]}>
      <header className="concert-head">
        <div className="wrap concert-head-grid">
          <p className="concert-date">
            <span className="concert-day">{Number(c.date.slice(8))}</span>
            <span>{monthYear(lang, c.date)}</span>
            <span>{weekday(lang, c.date)}, {atTime(lang, c.time)}</span>
          </p>
          <div>
            <p className="trail"><a href={href('concerts', lang)}>{s.nav.concerts}</a> · {s.types[c.type]}</p>
            <h1>{x.title}</h1>
            <p className="lead">{hallOf(c, lang)}{x.note ? ` · ${x.note}` : ''}</p>
            {!cancelled && (
              <IfPast iso={isoOf(c)} builtAt={BUILT_AT} past={null} ahead={
                <p className="head-buy"><a className="btn btn-gold" href={EVENTBOOK} rel="noopener">{c.onSale ? s.ticketsOnline : ro ? 'Disponibilitate pe Eventbook' : 'Elérhetőség az Eventbookon'}<span className="sr"> {s.opensEventbook}</span></a></p>} />
            )}
            {festival && <p><a href={`${href('festivals', lang)}#silvestri`}>{festival}</a></p>}
          </div>
        </div>
      </header>
      <div className="wrap block concert-body">
        <div>
          {cancelled && (
            <p className="alert"><strong>{s.cancelled}.</strong> {ro ? 'Concertul este marcat ca anulat în programul Filarmonicii. Pentru întrebări, sunați la secretariat: 0265 262 548.' : 'A hangverseny a Filharmónia műsorában töröltként szerepel. Kérdés esetén a titkárság: 0265 262 548.'}</p>
          )}
          {!cancelled && <IfPast iso={isoOf(c)} builtAt={BUILT_AT} ahead={null} past={<p className="alert alert-quiet"><strong>{s.past}.</strong> {s.pastText}</p>} />}
          <h2>{ro ? 'Interpreți' : 'Közreműködnek'}</h2>
          <dl className="performers">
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
          {x.about && <><h2>{'Neumarkt Brass Quintet'}</h2><p className="measure">{x.about}</p></>}
          {x.context && <ul className="context">{x.context.map((k) => <li key={k}>{k}</li>)}</ul>}
        </div>
        <aside className="concert-side">
          {c.poster && <img className="poster" src={c.poster} width={707} height={1000} loading="lazy" alt={ro ? `Afișul oficial al concertului din ${longDate(lang, c.date)}` : `A hangverseny hivatalos plakátja, ${longDate(lang, c.date)}`} />}
          {!cancelled && (
            <IfPast iso={isoOf(c)} builtAt={BUILT_AT} past={null} ahead={
              <div className="buy">
                <h2>{ro ? 'Bilete' : 'Jegyek'}</h2>
                {c.priceLei && <p><strong className="price">{c.priceLei} {s.lei}</strong> {ro ? 'preț întreg, după loc' : 'teljes ár, helytől függően'}</p>}
                <p><a className="btn btn-red" href={EVENTBOOK} rel="noopener">{c.onSale ? s.ticketsOnline : ro ? 'Disponibilitate pe Eventbook' : 'Elérhetőség az Eventbookon'}<span className="sr"> {s.opensEventbook}</span></a></p>
                <p>{ro ? 'Biletele cu reducere se cumpără doar la casă, până la ora 13:00 în ziua concertului.' : 'Kedvezményes jegy csak a jegyirodában váltható, a hangverseny napján 13 óráig.'} <a href={href('tickets', lang)}>{ro ? 'Prețuri și program' : 'Árak és nyitvatartás'}</a></p>
              </div>} />
          )}
          <ul className="docs">
            {c.programPdf && <li><Ext to={c.programPdf} lang={lang}>{ro ? 'Caietul-program (PDF)' : 'Műsorfüzet (PDF)'}</Ext></li>}
            {c.hall === 'mare' && <li><Ext to={SEAT_PLAN} lang={lang}>{ro ? 'Planul Sălii mari (PDF)' : 'A Nagyterem jegytérképe (PDF)'}</Ext></li>}
          </ul>
        </aside>
      </div>
      <nav className="wrap near" aria-label={ro ? 'Alte concerte' : 'További hangversenyek'}>
        {near.map((n, k) => n ? (
          <a key={n.id} href={href('concerts', lang, n.id)} className={k ? 'near-next' : ''}>
            <span>{longDate(lang, n.date)}{n.status === 'cancelled' ? ` · ${s.cancelled}` : ''}</span><strong>{n[lang].title}</strong>
          </a>
        ) : <span key={k} />)}
      </nav>
    </article>
  )
}
