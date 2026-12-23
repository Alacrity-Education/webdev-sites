import type { Metadata } from 'next'

import { MAP, NAME, STREET, TOWN, official } from '@content/company'
import { station } from '@content/photos'
import { Gap, PageHead, PhoneList, Picture, Source, Timetable } from '@/components/Bits'

export const metadata: Metadata = { title: 'Autogara Câmpia Turzii: orar', description: 'Orarul curselor Daghemana din Câmpia Turzii spre Pădureni, Urca și Ceanu Mare, adresa și telefoanele autogării.' }

export default function Page() {
  return (
    <>
      <PageHead title="Autogara Câmpia Turzii" lead="Cursele Daghemana spre Pădureni, Urca și Ceanu Mare." />
      <section className="wrap section">
        <h2>Orarul curselor</h2>
        <Timetable />
        <p className="more">„Dus” și „Întors” sunt denumirile din orarul oficial, care nu precizează localitatea de plecare pentru fiecare coloană.</p>
        <Gap>Data orarului, zilele de circulație, stațiile, prețul biletelor, programul autogării și cursele altor firme nu sunt publicate pe site-ul oficial.</Gap>
        <Source pages={[official.station]} />
      </section>
      <section className="band">
        <div className="wrap section about">
          <div>
            <h2>Unde este autogara</h2>
            <p><strong>{STREET}</strong><br />{TOWN}</p>
            <p><a href={MAP}>Caută adresa pe Google Maps<span aria-hidden="true"> ↗</span></a></p>
            <p>Autogara este administrată de {NAME}. Firma deservește comunele limitrofe ale orașului, cu curse regulate, și face curse ocazionale în țară și în străinătate.</p>
            <PhoneList />
          </div>
          <Picture photo={station} className="own-size" />
        </div>
      </section>
    </>
  )
}
