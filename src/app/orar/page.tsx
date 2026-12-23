import type { Metadata } from 'next'

import { CallButton, Gap, PageHead, Source, Tel } from '@/components/Bits'
import { Timetable } from '@/components/Timetable'
import { official, PHONE, PHONE_2 } from '@content/company'
import { directions } from '@content/timetable'

export const metadata: Metadata = {
  title: 'Orar transport Negrești-Oaș – Baia Mare',
  description: 'Orele curselor Copil Trans la Negrești-Oaș, Orașu Nou, Seini și Baia Mare, în ambele sensuri, de luni până vineri și duminica.',
}

export default function Orar() {
  return (
    <>
      <PageHead title="Orar transport" lead="Curse între Negrești-Oaș și Baia Mare, prin Orașu Nou și Seini." />
      <div className="wrap section">
        <p className="warn"><strong>Confirmați ora la telefon înainte de plecare:</strong> <Tel n={PHONE} /> sau <Tel n={PHONE_2} />. Pentru sâmbătă și sărbători, sunați.</p>
        <div className="tables">
          {directions.map((d) => (
            <section key={d.id}>
              <h2 id={d.id}><span className="nowrap">{d.from} –</span> {d.to}</h2>
              <Timetable d={d} />
            </section>
          ))}
        </div>
        <Source page={official.timetable} />
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>Bilete și locul de urcare</h2>
          <p>Pentru prețul biletului, locul de îmbarcare și rezervări, sunați înainte de drum.</p>
          <p className="buttons"><CallButton /></p>
          <Gap>data de la care este valabil orarul, prețul biletelor, locul de îmbarcare din fiecare localitate, cum se fac rezervările, cursele de sâmbătă și de sărbători.</Gap>
        </div>
      </section>
    </>
  )
}
