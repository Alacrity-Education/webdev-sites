import type { Metadata } from 'next'

import { page } from '@content/company'
import { days } from '@content/timetable'
import { Gap, PageHead, Phones } from '@/components/Bits'
import { DayTable, Published } from '@/components/DayTable'
export const metadata: Metadata = {
  title: 'Programul autobuzelor din Giurgiu',
  description: 'Orele autobuzelor T1, T2, T3A, T3B, T3C, T4 și T5 din municipiul Giurgiu: luni–vineri, sâmbătă și zile nelucrătoare, duminică.',
}

export default function Program() {
  return (
    <>
      <PageHead title="Program" lead="Mijloacele de transport în comun din municipiul Giurgiu." />
      <div className="wrap"><Published call /></div>
      <nav className="wrap jump" aria-label="Zilele din program">
        {days.map((d) => <a key={d.key} href={`#${d.id}`}>{d.label}</a>)}
      </nav>
      {days.map((d) => (
        <section key={d.key} id={d.id} className="day">
          <div className="wrap section">
            <h2>{d.title}</h2>
            <Published />
            <DayTable day={d} />
            </div>
        </section>
      ))}
      <section className="band">
        <div className="wrap section stack">
          <Gap>Stațiile de pe traseu, prețul biletelor și al abonamentelor, data de la care este valabil programul și orele curselor județene și interjudețene. Până atunci, întrebați la <Phones />.</Gap>
          <p className="small"><a href={page('program')}>Programul pe libertrans.ro</a></p>
        </div>
      </section>
    </>
  )
}
