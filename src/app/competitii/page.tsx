import type { Metadata } from 'next'

import { READ } from '@content/company'
import { Ext, Head, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Competiții de înot',
  description: 'Cupa Delmadi și Cupa Moș Delmadi la Piatra Neamț: ultimele ediții, rezultate, liste de start și arhiva competițiilor.',
}

const events = [
  { date: '8–9 noiembrie 2025', name: 'Cupa Moș Delmadi, ediția a XIV-a', text: 'Proiect finanțat de Municipiul Piatra-Neamț.', docs: [['rezultate-finale-mosdelmadi-2025.pdf', 'Rezultate finale (PDF)'], ['lds_cupamosdelmadi2025.pdf', 'Lista de start (PDF)']] },
  { date: '27–28 septembrie 2025', name: 'Cupa Delmadi, ediția a XV-a', text: 'Proiect finanțat de Consiliul Județean Neamț.', docs: [['rezultate-cupadelmadi-27-28sept-2025.pdf', 'Rezultate (PDF)'], ['lista%20start-cupadelmadi15-27-28%20sept-2025.pdf', 'Lista de start (PDF)']] },
  { date: '26 noiembrie 2023', name: 'Cupa Moș Delmadi, ediția a XII-a', docs: [['mosdelmadi-2023.html', 'Rezultate']] },
  { date: '26–27 august 2023', name: 'Cupa Delmadi, ediția a XI-a', docs: [['rezultate-cupadelmadi-2023.pdf', 'Rezultate (PDF)'], ['lista-start-cupa-delmadi-editia-11-2023.pdf', 'Lista de start (PDF)']] },
]

export default function Page() {
  return (
    <>
      <Head title="Competiții" lead="Club Sportiv Delmadi organizează la Piatra Neamț Cupa Delmadi și Cupa Moș Delmadi.">
        <p className="notice">La <span className="nowrap">{READ}</span>, pe site-ul oficial nu era anunțat niciun concurs viitor.</p>
      </Head>
      <section className="wrap section">
        <h2>Ultimele ediții</h2>
        <ul className="events">
          {events.map((e) => (
            <li key={e.name}>
              <p className="event-date">{e.date}</p>
              <div>
                <h3>{e.name}</h3>
                {e.text && <p>{e.text}</p>}
                <p className="docs">{e.docs.map(([h, l]) => <Ext key={h} to={h!}>{l}</Ext>)}</p>
              </div>
            </li>
          ))}
        </ul>
        <Source />
      </section>
      <section className="band">
        <div className="wrap section prose">
          <h2>Arhivă</h2>
          <p>Concursurile la care a participat clubul, pe ani:</p>
          <p className="docs">{[2019, 2018, 2017, 2016, 2015].map((y) => <Ext key={y} to={`competitii-${y}.html`}>{y}</Ext>)}</p>
          <p>Celelalte rezultate, până în 2022, sunt în coloana din stânga de pe <Ext to="">prima pagină a site-ului oficial</Ext>.</p>
        </div>
      </section>
    </>
  )
}
