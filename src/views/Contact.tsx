import { FAX, PHONE, PHONE_TERMINAL } from '@content/company'
import { Gap, Mail, nb, PageHead, Tel } from '@/components/Bits'
import { type Lang, url } from '@/site/pages'

export function Contact({ l }: { l: Lang }) {
  const ro = l === 'ro'
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap tail split">
        <section>
          <h2>{ro ? 'Telefon și e-mail' : 'Phone and e-mail'}</h2>
          <p className="big"><Tel n={PHONE} /><br /><Tel n={PHONE_TERMINAL} /></p>
          <p>E-mail: <Mail /><br />Fax: {nb(FAX)}</p>
          <Gap l={l}>{ro ? 'Programul de lucru.' : 'Working hours.'}</Gap>
        </section>
        <section>
          <h2>{ro ? 'Adresă' : 'Address'}</h2>
          <address>
            <strong>Romcargo Maritim SA</strong><br />
            {ro ? <>Municipiul Constanța, Port Constanța, Sector Sud,<br />{nb('Poarta 10')}, {nb('Dana PL6')}<br />Județul Constanța, România</> : <>Constanța port, Southern Sector,<br />{nb('Gate 10')}, {nb('berth PL6')}<br />Constanța, Constanța county, Romania</>}
          </address>
          <p><a href={url('maps', l)}>{ro ? 'Harta drumului de acces' : 'Map of the access road'}</a></p>
        </section>
      </div>
      <section className="band" id={ro ? 'oferta' : 'quote'}>
        <div className="wrap section narrow">
          <h2>{ro ? 'Cereți o ofertă' : 'Request a quote'}</h2>
          <p>{ro ? <>Sunați la <Tel n={PHONE} /> sau scrieți la <Mail />. Vă ajută să ne spuneți:</> : <>Call <Tel n={PHONE} /> or write to <Mail />. It helps if you tell us:</>}</p>
          <ul>
            {(ro ? ['ce vehicule aveți și câte sunt', 'dacă vin sau pleacă pe mare, cu trenul sau cu camionul', 'pentru nave: pescajul și data sosirii', 'cât timp vor sta în terminal'] : ['which vehicles you have, and how many', 'whether they arrive or leave by sea, train or truck', 'for ships: the draft and the arrival date', 'how long they will stay in the terminal']).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
