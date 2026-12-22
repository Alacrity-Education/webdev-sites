import { Ext, Missing, PageHead } from '@/components/Parts'
import { Today, Until } from '@/components/Today'
import { getProgram } from '@/site/data'
import { addDays, DAYS, formatRange, range, weekday } from '@/site/dates'
import { CHECKED, EMAIL, pageMeta, PHONE, TICKETS } from '@/site/meta'

export const generateMetadata = () => pageMeta('info-vizitatori')

export default async function Visit() {
  const p = await getProgram()
  const days = (from: string, to: string) => {
    if (from === to) return DAYS[weekday(from)]
    return `${DAYS[weekday(from)]}${addDays(from, 1) === to ? ' și ' : '–'}${DAYS[weekday(to)]}`
  }
  return (
    <>
      <PageHead title="Program și tarife" lead="Când este deschis castelul, cât costă biletul și la ce să fiți atenți în timpul vizitei.">
        <p className="actions"><Ext className="btn" href={TICKETS}>Cumpără bilete online</Ext></p>
      </PageHead>
      <div className="wrap section two">
        <section id="program">
          <h2>Program de vizitare</h2>
          <p className="now"><Today program={p} /></p>
          <table>
            <caption>{formatRange(p.season.from, p.season.to)}</caption>
            <tbody>
              <tr><th scope="row">Luni</th><td>{range(p.week[0]!)}</td></tr>
              <tr><th scope="row">Marți–duminică</th><td>{range(p.week[1]!)}</td></tr>
            </tbody>
          </table>
        </section>
        <Until date={p.special.periods.at(-1)!.to}>
          <section id="sarbatori">
            <h2>Program de sărbători</h2>
            <table>
              <caption>Iarna 2026–2027</caption>
              <tbody>
                {p.special.periods.map((s) => (
                  <tr key={s.from} data-closed={!s.hours || undefined}>
                    <th scope="row">{formatRange(s.from, s.to)}<small>{days(s.from, s.to)}</small></th>
                    <td>{s.hours ? range(s.hours) : 'închis'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </Until>
      </div>
      <div className="band section" id="tarife">
        <div className="wrap">
          <h2>Taxe de vizitare {p.year}</h2>
          <p className="intro">Biletul include vizitarea a trei locuri: {p.includes.slice(0, -1).join(', ')} și {p.includes.at(-1)}.</p>
          <div className="fees">
            {p.fees.map((f) => (
              <table key={f.title}>
                <caption>{f.title}</caption>
                <tbody>
                  {f.rows.map((r) => (
                    <tr key={r.label}><th scope="row">{r.label}{r.note && <small>{r.note}</small>}</th><td>{r.price}</td></tr>
                  ))}
                </tbody>
              </table>
            ))}
            <div className="prose">
              <h3>Acces gratuit</h3>
              <ul>{p.free.map((f) => <li key={f}>{f}</li>)}</ul>
              <p>Gratuitățile se acordă pe baza actelor doveditoare.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap section two">
        <section className="prose" id="atentie">
          <h2>Atenție în timpul vizitei</h2>
          <p>Vizitarea Castelului Corvinilor presupune atenție sporită din partea dumneavoastră.</p>
          <ul>{p.safety.map((s) => <li key={s}>{s}</li>)}</ul>
          <p><strong>Nu este permis accesul cu animale de companie.</strong></p>
        </section>
        <section className="prose">
          <h2>Informații</h2>
          <p>Pentru călătoria spre Hunedoara și alte obiective din municipiu, întrebați muzeul.</p>
          <p><a href={`tel:${PHONE.replace(/ /g, '')}`}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><a href="/localizarea-castelului">Cum se ajunge la castel</a></p>
          <Missing items={p.missing} />
          <p className="note">Program și tarife preluate de pe site-ul oficial la {CHECKED}.</p>
        </section>
      </div>
    </>
  )
}
