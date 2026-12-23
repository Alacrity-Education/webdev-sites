import type { Metadata } from 'next'

import { EMAIL, OFFICIAL, PHONE, READ } from '@content/company'
import { CallButton, Gap, Mail, PageHead, Tel } from '@/components/Bits'
import { Vehicles } from '@/components/Vehicles'

export const metadata: Metadata = { title: 'Servicii: închirieri și curse regulate', description: 'Microbuze și autocare de închiriat la Exclusiv LV Satu Mare, cu numărul de locuri și dotările, cum cereți o ofertă și cursele regulate.' }

const subject = encodeURIComponent('Cerere de ofertă: închiriere cu Exclusiv LV')
const body = encodeURIComponent('Data și ora plecării:\r\nDe unde:\r\nUnde:\r\nData întoarcerii:\r\nNumăr de persoane:\r\nTelefon:\r\n')

export default function Page() {
  return (
    <>
      <PageHead title="Servicii" lead="Închirieri de microbuze și autocare pentru transport intern și internațional, și curse regulate din Satu Mare." />
      <section className="wrap section" id="inchirieri">
        <h2>Închirieri</h2>
        <p className="intro">Pentru tur de oraș, obiective turistice, tururi ale României și ale Europei, conferințe, simpozioane și evenimente. Transportul angajaților se face pe bază de contract.</p>
        <Vehicles />
        <p className="small">Mașinile, locurile, dotările și numărul de stele sunt cele scrise pe <a href={`${OFFICIAL}servicii.html`}>pagina oficială</a>, citită la {READ}. Lista nu are dată: întrebați ce mașini sunt disponibile acum.</p>
      </section>
      <section className="tint" id="oferta">
        <div className="wrap section">
          <h2>Cum cereți o ofertă</h2>
          <p className="intro">Sunați la <Tel n={PHONE} /> sau scrieți la <Mail />. Spuneți data, de unde plecați, unde mergeți, când vă întoarceți și câte persoane sunteți.</p>
          <p className="buttons"><CallButton /> <a className="btn btn-line" href={`mailto:${EMAIL}?subject=${subject}&body=${body}`}>Scrieți un e-mail</a></p>
          <Gap>Tarifele de închiriere nu sunt publicate pe site-ul oficial.</Gap>
        </div>
      </section>
      <section className="wrap section" id="rute">
        <h2>Rute de transport</h2>
        <p className="intro">Între Satu Mare și Halmeu, de luni până vineri, programul are plecări din oră în oră: din Satu Mare de la 05:00 la 20:00, din Halmeu de la 05:50 la 20:50. Celelalte rute merg la Tarna Mare, Culciu Mare, Apateu, Turț și Gherța Mică.</p>
        <p className="small">Programul nu are dată. Confirmați ora la telefon.</p>
        <p className="buttons"><a className="btn" href="/program-transport">Program transport</a></p>
      </section>
    </>
  )
}
