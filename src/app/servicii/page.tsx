import type { Metadata } from 'next'

import { EASYAWB } from '@content/company'
import { Ext, Head, Source, Tel, TrackButton } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Servicii de curierat exclusive pentru Transilvania: livrare în 24 sau 48 de ore, ușă în ușă, ramburs, retur de documente, asigurarea mărfii.',
}

const included = [
  ['Serviciul 24', 'Livrare în maximum 24 h, în localitățile aflate pe o rază de 20 km de punctele marcate pe hartă.'],
  ['Serviciul 48', 'Livrare în maximum 48 h, în orice localitate din aria de acoperire.'],
  ['Urmărirea coletelor', 'Sistem electronic de urmărire a coletelor.'],
  ['Ușă în ușă', 'Sistem de ridicare și livrare a expedițiilor ușă în ușă.'],
  ['Avizare', 'Destinatarul este avizat dacă lipsește.'],
  ['Plata la destinație', 'Serviciul prestat poate fi plătit la destinație.'],
]
const extra = [
  ['Retur de documente', 'Documente ștampilate: ordin de plată, cec, facturi, avize de expediție.', '19 RON'],
  ['Ramburs', 'Trimiterea expedițiilor cu ramburs.', '10 RON + 1% din valoarea rambursată'],
  ['Asigurarea mărfii', 'Posibilitatea de asigurare a mărfii.', '1% din valoarea declarată'],
  ['Redirecționare', 'Redirecționarea expediției la cererea expeditorului.', ''],
]

export default function Page() {
  return (
    <>
      <Head title="Servicii" lead="Servicii exclusive pentru Transilvania.">
        <p className="buttons"><TrackButton /> <Ext className="btn btn-line" href={EASYAWB}>Scrisori de transport în EasyAWB</Ext></p>
      </Head>
      <section className="wrap section">
        <h2>Fără taxe suplimentare</h2>
        <ul className="grid">
          {included.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ul>
        <p className="after">
          Pagina de acoperire anunță și <a href="/acoperire">Serviciul Prima Oră</a>, cu livrare în intervalul <span className="nowrap">8-11 a.m.</span>{' '}
          Tariful lui nu este publicat separat: întrebați la <Tel />.
        </p>
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>La cerere</h2>
          <ul className="grid grid-2">
            {extra.map(([t, d, p]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
                <p>{p ? <><strong>{p}</strong>, fără TVA</> : <>Tariful nu este publicat: sunați la <Tel />.</>}</p>
              </li>
            ))}
          </ul>
          <p className="after">
            <a href="/tarife">Toate tarifele</a>. <a href="/conditii">Cum ambalați coletul, ce nu se poate trimite și până la ce sumă merge rambursul</a>.
          </p>
          <Source page="pagini/servicii.html">Prețurile sunt de pe pagina de tarife.</Source>
        </div>
      </section>
    </>
  )
}
