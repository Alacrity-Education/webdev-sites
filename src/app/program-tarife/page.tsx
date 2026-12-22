import { Ext, FeesTable, Missing, PageHead, tel } from '@/components/Parts'
import { Today } from '@/components/Today'
import { getProgram } from '@/site/data'
import { EMAIL, pageMeta, PHONE } from '@/site/meta'

export const generateMetadata = () => pageMeta('program-tarife')

export default async function Visit() {
  const p = await getProgram()
  return (
    <>
      <PageHead title="Program și tarife"><Today summer={p.summer} winter={p.winter} /></PageHead>
      <div className="wrap">
        <section className="section" id="program">
          <h2>Program de vizitare</h2>
          <dl className="hours">
            <div><dt>Vara</dt><dd>{p.summer.join('–')}</dd></div>
            <div><dt>Iarna</dt><dd>{p.winter.join('–')}</dd></div>
            <div><dt>Luni</dt><dd>închis</dd></div>
          </dl>
          <p>Programul este același la toate muzeele, cu excepția Muzeului Viei și Vinului din Drăgășani, pentru care nu este publicat.</p>
          <Missing><p>Datele la care încep programul de vară și cel de iarnă și programul de sărbători. Până atunci, sunați la <a href={tel(PHONE)}>{PHONE}</a> înainte de vizită.</p></Missing>
        </section>

        <section className="section" id="tarife">
          <h2>Bilete 2026</h2>
          <FeesTable fees={p.fees} />
          <p className="note">* Preț de persoană, la grupuri de cel puțin 10. Tarife valabile din {p.feesFrom}, conform <Ext href={p.feesUrl}>deciziei muzeului</Ext>.</p>
          <Missing><p>Tariful pentru Muzeul Viei și Vinului din Drăgășani și tariful pentru elevii și studenții care vin individual: nu apar în lista oficială.</p></Missing>
        </section>

        <section className="section" id="gratuitati">
          <h2>Intrare gratuită și reduceri</h2>
          <p>Intră gratuit:</p>
          <ul className="list">{p.free.map((f) => <li key={f}>{f}.</li>)}</ul>
          <p>{p.reduced}</p>
        </section>

        <section className="section" id="alte-tarife">
          <h2>Fotografiere și evenimente</h2>
          <div className="other-fees">
            {p.fees.filter((f) => f.other.length).map((f) => (
              <details key={f.key}>
                <summary>{f.title}</summary>
                <table>
                  <tbody>
                    {f.other.map((o) => <tr key={o.label}><th scope="row">{o.label}</th><td>{o.lei} lei / {o.per}</td></tr>)}
                  </tbody>
                </table>
              </details>
            ))}
            <details>
              <summary>Servicii de arheologie</summary>
              <table>
                <tbody>
                  {p.archaeology.map((a) => <tr key={a}><th scope="row">{a[0]!.toUpperCase() + a.slice(1)}</th><td>{p.archaeologyLei} lei / zi</td></tr>)}
                </tbody>
              </table>
              <p className="note">Tarife valabile pentru cel mult două zile. Pentru perioade mai lungi se întocmește deviz.</p>
            </details>
          </div>
        </section>

        <section className="section" id="grupuri">
          <h2>Grupuri și ghidaj</h2>
          <p>Ghidajul costă 30 de lei pe tur. Pentru grupuri, sunați la <a href={tel(PHONE)}>{PHONE}</a> sau scrieți la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <Missing><p>Cum se fac programările, accesul cu scaun rulant și locurile de parcare la fiecare muzeu.</p></Missing>
        </section>
      </div>
    </>
  )
}
