import { Ext, Fees, Missing, PageHead, range, tel } from '@/components/Parts'
import { SpecialHours, Today } from '@/components/Today'
import { getVisit } from '@/site/data'
import { ADDRESS, EMAIL, MAP, pageMeta, PHONES } from '@/site/meta'

export const generateMetadata = () => pageMeta('program-si-tarife')

export default async function Page() {
  const v = await getVisit()
  return (
    <>
      <PageHead title="Program și tarife">
        <Today hours={v.hours} />
        <p className="actions">
          <Ext className="btn" href={v.tickets}>Bilete online</Ext>
          <a className="btn btn-line" href={tel(PHONES[0]!)}>Sunați la {PHONES[0]}</a>
        </p>
      </PageHead>
      <section className="section wrap split" id="program">
        <div>
          <h2>Program</h2>
          <p className="big-hours">{range(['09:00', '17:00'])}</p>
          <p>De marți până duminică. Ultima intrare la 16:30.</p>
          <p>Lunea este închis.</p>
          <p><Ext href={MAP}>{ADDRESS}</Ext></p>
        </div>
        <SpecialHours hours={v.hours} until={v.hours.special.until}>
          <p>Intrarea în expoziții se face cu cel puțin o jumătate de oră înainte de închidere. <Ext href={v.hours.special.source}>Anunțul muzeului</Ext></p>
        </SpecialHours>
      </section>
      <section className="section band" id="tarife">
        <div className="wrap">
          <h2>Tarife</h2>
          <div className="split">
            <div>
              <Fees fees={v.fees} caption="Bilet de intrare" />
              <p className="muted source">Tarife din {v.feesDate}. <Ext href={v.feesSource}>Tarife, pe site-ul oficial</Ext></p>
            </div>
            <Fees fees={v.extra} caption="Ghidaj, taxe și servicii" />
          </div>
        </div>
      </section>
      <section className="section wrap split" id="gratuit">
        <div>
          <h2>Intrare gratuită</h2>
          <ul className="list">{v.free.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2>Acces și grupuri</h2>
          <p>Muzeul are rampă de acces, platformă elevatoare și toaletă pentru persoanele cu dizabilități. În expoziții sunt panouri explicative bilingve. <Ext href="https://www.muzeuminbm.ro/wp-content/uploads/2018/11/Raport-de-activitate-MusMin-2022-2025.pdf">Raportul muzeului, 2025 (PDF)</Ext></p>
          <p>Pentru ghidaj și vizite de grup, sunați la {PHONES.map((p, i) => <span key={p}>{i ? ' sau ' : ''}<a href={tel(p)}>{p}</a></span>)} ori scrieți la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Pentru școli, vedeți și <a href="/educatie">programele educaționale</a>.</p>
          <Missing>
            <ul>
              <li>Unde se poate parca și ce autobuze opresc lângă muzeu</li>
              <li>Tariful ghidajului pentru grupuri de peste 10 persoane</li>
              <li>Programul de Paște, de Rusalii și din celelalte zile libere ale anului 2027</li>
            </ul>
          </Missing>
        </div>
      </section>
    </>
  )
}
