import { Ext, Fees, Missing, PageHead, range, tel } from '@/components/Parts'
import { Today } from '@/components/Today'
import { getVisit } from '@/site/data'
import { ADDRESS, EMAIL, FAX, MAP, pageMeta, PHONE } from '@/site/meta'

export const generateMetadata = () => pageMeta('informatii-utile')

export default async function Page() {
  const v = await getVisit()
  return (
    <>
      <PageHead title="Program, tarife și contact"><Today summer={v.summer} winter={v.winter} /></PageHead>
      <section className="section wrap split" id="program">
        <div>
          <h2>Program de vizitare</h2>
          <p>{v.days}, la Muzeul Satului.</p>
          <dl className="hours">
            {[v.summer, v.winter].map((s) => (
              <div key={s.months}>
                <dt>{s.months}</dt>
                <dd>{range(s.hours)}<small>ultima intrare la {s.last}</small></dd>
              </div>
            ))}
          </dl>
          <p>Clădirea pavilionară este închisă temporar pentru reabilitare.</p>
        </div>
        <Missing>
          <ul>
            <li>Ziua de luni. Pagina „Informații utile” din 2025 indică program și luni, iar iarna de la 8:00 în timpul săptămânii. Afișele din 2025–2026 și subsolul paginilor indică marți–duminică.</li>
            <li>Data la care se trece de la un sezon la altul. Aprilie și octombrie apar în ambele.</li>
            <li>Programul de sărbători 2026–2027. Până atunci, sunați la <a href={tel(PHONE)}>{PHONE}</a>.</li>
          </ul>
        </Missing>
      </section>

      <section className="section band" id="tarife">
        <div className="wrap">
          <h2>Tarife {v.feesYear}</h2>
          <div className="tables">
            <Fees fees={v.fees} caption="Muzeul Satului, de persoană" />
            <div>
              <Fees fees={v.single} caption="Bilet unic pentru toate muzeele din Baia Mare, valabil 15 zile" />
              <Fees fees={v.pass} caption={`Abonament, valabil pe durata anului ${v.feesYear}`} />
            </div>
          </div>
          <p>Din iunie 2020, la ambele sedii <Ext href="https://etnografie-maramures.ro/plata-cu-cardul-la-muzeu/">se poate plăti cu cardul</Ext>.</p>
          <p>Abonamentul se prezintă la intrare și dă acces la expozițiile permanente și temporare din ambele locații, dar nu la evenimentele organizate de parteneri.</p>
          <Missing><p>Tarifele pentru 2026 și 2027. Ultima listă publicată este din {v.feesYear}.</p></Missing>
        </div>
      </section>

      <section className="section wrap tables" id="alte-tarife">
        <div>
          <h2>Ghidaj, ateliere, fotografiere, evenimente</h2>
          <Fees fees={v.other} caption={`Tarife ${v.feesYear}`} />
        </div>
        <div id="gratuitati">
          <h2>Intrare gratuită</h2>
          <ul className="list">{v.free.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>

      <section className="section wrap split" id="contact">
        <div>
          <h2>Contact</h2>
          <dl className="contact">
            <div><dt>Adresă</dt><dd>{ADDRESS}<br /><Ext href={MAP}>Vedeți pe hartă</Ext></dd></div>
            <div><dt>Secretariat</dt><dd><a href={tel(PHONE)}>{PHONE}</a></dd></div>
            <div><dt>Fax</dt><dd>{FAX}</dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          </dl>
          <p>Pentru sesizări și sugestii: compartimentul Financiar-Contabil-Resurse Umane, la Muzeul Satului, etajul I, sau prin e-mail. Casa de bilete este la intrare, în <a href="/muzeul-satului/casa-poarta">Casa poartă</a>.</p>
        </div>
        <Missing>
          <ul>
            <li>Transport public și parcare.</li>
            <li>Acces pentru persoane cu mobilitate redusă și pentru cărucioare.</li>
            <li>Durata recomandată a vizitei.</li>
          </ul>
        </Missing>
      </section>
    </>
  )
}
