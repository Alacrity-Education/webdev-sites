import type { Metadata } from 'next'

import { days, FILE_DATE } from '@content/timetable'
import { Gap, PageHead, Phones } from '@/components/Bits'
import { DayTable, Source } from '@/components/DayTable'
import { TodayTag } from '@/components/Today'

export const metadata: Metadata = {
  title: 'Programul autobuzelor din Giurgiu',
  description: 'Orele autobuzelor T1, T2, T3A, T3B, T3C, T4 și T5 din municipiul Giurgiu: luni–vineri, sâmbătă și zile nelucrătoare, duminică.',
}

export default function Program() {
  return (
    <>
      <PageHead title="Program" lead={<>Mijloacele de transport în comun din municipiul Giurgiu. Orele sunt cele din imaginile firmei, fișiere din {FILE_DATE}; înainte de drum, confirmați-le la <Phones />.</>} />
      <nav className="wrap jump" aria-label="Zilele din program">
        {days.map((d) => <a key={d.key} href={`#${d.id}`}>{d.label}</a>)}
      </nav>
      {days.map((d) => (
        <section key={d.key} id={d.id} className="day">
          <div className="wrap section">
            <h2>{d.title} <TodayTag day={d.key} /></h2>
            <DayTable day={d} />
            <Source day={d} />
          </div>
        </section>
      ))}
      <section className="band" id="lamuriri">
        <div className="wrap section two">
          <div>
            <h2>Cum se citesc orele</h2>
            <ul>
              <li>Fiecare rând are o pereche de ore, ca în imagine. Originalul nu spune dacă sunt plecări de la cele două capete sau plecare și sosire.</li>
              <li>„DAS” apare după unele ore de la T4 și T5. Am păstrat mențiunea; originalul nu o explică. În titlul liniei T4, DAS este unul dintre capete.</li>
              <li>T1, luni⁠–⁠vineri: după 12:30–13:00 urmează 14:30–15:00. Ora 13:30–14:00 apare numai sâmbătă și duminică.</li>
              <li>T2: sensul CET – Comat apare numai în programul de luni⁠–⁠vineri.</li>
              <li>T5: primul rând are o singură oră, 7:30. La fel rândul de la 16:30, luni⁠–⁠vineri.</li>
            </ul>
          </div>
          <div>
            <h2>Ce nu este publicat</h2>
            <Gap>Stațiile de pe traseu, prețul biletelor și al abonamentelor, data de la care este valabil programul și orele curselor județene și interjudețene. Până atunci, întrebați la <Phones />.</Gap>
          </div>
        </div>
      </section>
    </>
  )
}
