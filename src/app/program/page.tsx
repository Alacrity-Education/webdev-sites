import type { Metadata } from 'next'

import { lines } from '@content/lines'

import { Facebook, Gap, PageHead, PhoneFirst } from '@/components/Bits'
import { LineList, LineTimes } from '@/components/Timetable'

export const metadata: Metadata = {
  title: 'Programul curselor (2022)',
  description: 'Orele de plecare Mc Daniels: Satu Mare – Carei – Tășnad, Carei – Urziceni, Carei – Foieni, Carei – Berveni și Tășnad – Săcășeni.',
}

export default function Program() {
  return (
    <>
      <PageHead title="Programul curselor, orar din 2022" lead="Orele de plecare din fiecare localitate." />
      <div className="wrap section program">
        <nav aria-label="Curse"><LineList /></nav>
        <div>
          <PhoneFirst />
          {lines.map((l) => <LineTimes key={l.id} line={l} />)}
          <Gap>prețurile biletelor, adresele stațiilor și programul de sărbători. Până atunci, întrebați la telefon sau vedeți <Facebook />.</Gap>
        </div>
      </div>
    </>
  )
}
